import "server-only";

import { eq } from "drizzle-orm";

import { db } from "@/db";
import { payments } from "@/db/schema";

import { requestStkPush } from "./mpesa";
import { cancelUnpaidOrder } from "../orders/cancel-order";

export async function startPaymentOrder(order: {
  id: string;
  orderNumber: string;
  customerPhone: string;
  totalKes: number;
}) {
  const [payment] = await db
    .insert(payments)
    .values({
      orderId: order.id,
      phoneNumber: order.customerPhone,
      amountKes: order.totalKes,
    })
    .returning({ id: payments.id });

  try {
    const ids = await requestStkPush({
      paymentId: payment.id,
      phone: order.customerPhone,
      amountKes: order.totalKes,
      orderNumber: order.orderNumber,
    });

    await db.update(payments).set(ids).where(eq(payments.id, payment.id));
  } catch (error) {
    console.error("startPayment failed", error);
    await db.transaction(async (tx) => {
      await tx
        .update(payments)
        .set({
          status: "failed",
          resultDesc: "Could not send the M-Pesa request.",
        })
        .where(eq(payments.id, payment.id));

      await cancelUnpaidOrder(tx, order.id);
    });
  }
}
