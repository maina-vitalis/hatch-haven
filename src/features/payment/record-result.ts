import "server-only";

import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import { orders, payments } from "@/db/schema";
import { cancelUnpaidOrder } from "@/features/orders/cancel-order";

import { toSubunits, type Transaction } from "./paystack";

// Paystack is finished with these and no money moved.
const DEAD = ["failed", "abandoned", "reversed"];

// A failed card attempt can be retried in the same popup, so a payment is
// only given up on once the order's hold has run out (`final`).
type Options = { final?: boolean };

// Used by the webhook, the order page and the expiry job.
// A transaction of `null` means Paystack has never seen the reference.
export async function recordTransaction(
  reference: string,
  transaction: Transaction | null,
  { final = false }: Options = {},
) {
  const succeeded = transaction?.status === "success";
  const failed = final && (!transaction || DEAD.includes(transaction.status));

  if (!succeeded && !failed) return;

  await db.transaction(async (tx) => {
    // Lock the row, so a repeated webhook has to wait its turn.
    const [payment] = await tx
      .select()
      .from(payments)
      .where(eq(payments.reference, reference))
      .for("update");

    if (!payment || payment.status === "success") return;

    if (!succeeded) {
      await tx
        .update(payments)
        .set({
          status: "failed",
          resultDesc: transaction?.gateway_response ?? "Payment not completed.",
          channel: transaction?.channel,
          rawCallback: transaction,
        })
        .where(eq(payments.id, payment.id));

      await cancelUnpaidOrder(tx, payment.orderId);
      return;
    }

    if (
      transaction.amount !== toSubunits(payment.amountKes) ||
      transaction.currency !== "KES"
    ) {
      console.error("Paystack payment needs checking by hand", reference);
      await tx
        .update(payments)
        .set({
          resultDesc: "Wrong amount or currency. Check by hand.",
          rawCallback: transaction,
        })
        .where(eq(payments.id, payment.id));
      return;
    }

    await tx
      .update(payments)
      .set({
        status: "success",
        channel: transaction.channel,
        resultDesc: transaction.gateway_response,
        rawCallback: transaction,
        paidAt: new Date(),
      })
      .where(eq(payments.id, payment.id));

    const [paidOrder] = await tx
      .update(orders)
      .set({ status: "paid" })
      .where(
        and(
          eq(orders.id, payment.orderId),
          eq(orders.status, "pending_payment"),
        ),
      )
      .returning({ id: orders.id });

    if (!paidOrder) {
      console.error("Paid after the order was cancelled", payment.orderId);
    }
  });
}
