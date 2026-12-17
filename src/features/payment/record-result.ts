import "server-only";

import { and, eq } from "drizzle-orm";
import { z } from "zod";
import { cancelUnpaidOrder } from "@/features/orders/cancel-order";

import { db } from "@/db";
import { orders, payments } from "@/db/schema";

export const callbackSchema = z.object({
  Body: z.object({
    stkCallback: z.object({
      CheckoutRequestID: z.string(),
      ResultCode: z.coerce.number(),
      ResultDesc: z.string(),
      CallbackMetadata: z
        .object({
          Item: z.array(
            z.object({
              Name: z.string(),
              Value: z.union([z.string(), z.number()]).optional(),
            }),
          ),
        })
        .optional(),
    }),
  }),
});

type Callback = z.infer<typeof callbackSchema>;

export async function recordResult(paymentId: string, callback: Callback) {
  const result = callback.Body.stkCallback;
  const details = result.CallbackMetadata?.Item ?? [];

  const getValue = (name: string) =>
    details.find((item) => item.Name === name)?.Value;

  await db.transaction(async (tx) => {
    // Lock the row, so a repeated callback has to wait its turn.
    const [payment] = await tx
      .select()
      .from(payments)
      .where(eq(payments.id, paymentId))
      .for("update");

    if (!payment || payment.status === "success") return;

    if (
      payment.checkoutRequestId &&
      payment.checkoutRequestId !== result.CheckoutRequestID
    ) {
      console.error("M-Pesa callback does not match payment", paymentId);
      return;
    }

    if (result.ResultCode !== 0) {
      await tx
        .update(payments)
        .set({
          status: "failed",
          resultDesc: result.ResultDesc,
          rawCallback: callback,
        })
        .where(eq(payments.id, paymentId));

      await cancelUnpaidOrder(tx, payment.orderId);

      return;
    }

    const receipt = getValue("MpesaReceiptNumber");

    if (Number(getValue("Amount")) !== payment.amountKes || !receipt) {
      console.error("M-Pesa payment needs checking by hand", paymentId);
      await tx
        .update(payments)
        .set({
          resultDesc: "Wrong amount or no receipt. Check by hand.",
          rawCallback: callback,
        })
        .where(eq(payments.id, paymentId));
      return;
    }

    await tx
      .update(payments)
      .set({
        status: "success",
        checkoutRequestId: result.CheckoutRequestID,
        mpesaReceiptNumber: String(receipt),
        resultDesc: result.ResultDesc,
        rawCallback: callback,
        paidAt: new Date(),
      })
      .where(eq(payments.id, paymentId));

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
