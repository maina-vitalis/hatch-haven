import "server-only";

import { db } from "@/db";
import { cancelUnpaidOrder } from "@/features/orders/cancel-order";

import { verifyTransaction } from "./paystack";
import { recordTransaction } from "./record-result";

export async function expireOrders() {
  const expired = await db.query.orders.findMany({
    where: {
      status: "pending_payment",
      reservedUntil: { lt: new Date() },
      OR: [
        { payments: { status: "pending", rawCallback: { isNull: true } } },
        { NOT: { payments: true } },
      ],
    },
    with: { payments: { where: { status: "pending" }, limit: 1 } },
  });

  for (const order of expired) {
    const payment = order.payments[0];

    try {
      if (!payment?.reference) {
        await db.transaction((tx) => cancelUnpaidOrder(tx, order.id));
        continue;
      }

      // Asks Paystack what happened. It pays the order if the customer paid,
      // and cancels it if they did not.
      await recordTransaction(
        payment.reference,
        await verifyTransaction(payment.reference),
        { final: true },
      );
    } catch (error) {
      // No clear answer, so keep the order. The customer may have paid.
      console.error("Could not check order", order.orderNumber, error);
    }
  }

  return expired.length;
}
