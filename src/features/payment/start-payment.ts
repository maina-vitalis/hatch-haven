import "server-only";

import { randomUUID } from "node:crypto";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { payments } from "@/db/schema";

import { initializeTransaction } from "./paystack";
import { cancelUnpaidOrder } from "../orders/cancel-order";

// Returns the code that opens Paystack's payment window, or undefined if
// Paystack could not be reached. The order has been cancelled in that case.
export async function startPaymentOrder(order: {
  id: string;
  orderNumber: string;
  customerPhone: string;
  totalKes: number;
  email: string;
}) {
  const reference = `${order.orderNumber}-${randomUUID().slice(0, 8)}`;

  const [payment] = await db
    .insert(payments)
    .values({
      orderId: order.id,
      phoneNumber: order.customerPhone,
      amountKes: order.totalKes,
      reference,
    })
    .returning({ id: payments.id });

  try {
    const { access_code } = await initializeTransaction({
      email: order.email,
      amountKes: order.totalKes,
      reference,
      metadata: { orderNumber: order.orderNumber },
    });

    await db
      .update(payments)
      .set({ accessCode: access_code })
      .where(eq(payments.id, payment.id));

    return access_code;
  } catch (error) {
    console.error("startPayment failed", error);
    await db.transaction(async (tx) => {
      await tx
        .update(payments)
        .set({
          status: "failed",
          resultDesc: "Could not start the Paystack payment.",
        })
        .where(eq(payments.id, payment.id));

      await cancelUnpaidOrder(tx, order.id);
    });
  }
}
