import "server-only";

import { setTimeout as sleep } from "node:timers/promises";

import { db } from "@/db";
import { cancelUnpaidOrder } from "@/features/orders/cancel-order";

import { queryStkPush } from "./mpesa";
import { recordResult } from "./record-result";

// Safaricom can answer this while the customer is still paying.
const STILL_PROCESSING = 4999;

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
      if (!payment?.checkoutRequestId) {
        await db.transaction((tx) => cancelUnpaidOrder(tx, order.id));
        continue;
      }

      const result = await queryStkPush(payment.checkoutRequestId);

      if (result.ResultCode !== STILL_PROCESSING) {
        await recordResult(payment.id, {
          Body: {
            stkCallback: {
              CheckoutRequestID: payment.checkoutRequestId,
              ...result,
            },
          },
        });
      }
    } catch (error) {
      // No clear answer, so keep the order. The customer may have paid.
      console.error("Could not check order", order.orderNumber, error);
    }

    // Safaricom blocks us if we ask too quickly.
    await sleep(2_500);
  }

  return expired.length;
}
