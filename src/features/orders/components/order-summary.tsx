import { site } from "@/lib/site";
import { formatKes } from "@/lib/format";

import type { getMyOrder } from "../queries";
import { PaymentWatcher } from "./payment-watcher";
import { RetryButton } from "./retry-button";
import { OrderStatus } from "./order-status";

type Order = NonNullable<Awaited<ReturnType<typeof getMyOrder>>>;

export function OrderSummary({ order }: { order: Order }) {
  const paymentStatus = order.payments[0]?.status;
  return (
    <section className="flex flex-col gap-6 border bg-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="type-headline-md">Order {order.orderNumber}</h1>
        <span className="type-label-md bg-warning-muted px-2 py-1 text-warning-muted-foreground">
          <OrderStatus status={order.status} />{" "}
        </span>
      </div>

      {order.status === "pending_payment" && paymentStatus === "pending" && (
        <div className="border border-primary bg-primary-muted p-4">
          <p className="type-title-md">Check Your Phone</p>
          <p className="type-body-md">
            We sent an M-Pesa request for {formatKes(order.totalKes)} to +
            {order.customerPhone}. Enter your PIN to pay. This page updates by
            itself.
          </p>
          <PaymentWatcher />
        </div>
      )}

      {order.status === "cancelled" && paymentStatus === "failed" && (
        <div className="border border-destructive p-4">
          <p className="type-title-md">Payment Not Received</p>
          <p className="type-body-md">
            The M-Pesa payment did not go through, so this order was cancelled.
            You have not been charged.
          </p>
          <RetryButton orderNumber={order.orderNumber} />
        </div>
      )}

      {order.status === "paid" && (
        <div className="bg-success-muted p-4 text-success-muted-foreground">
          <p className="type-title-md">Payment Received</p>
          <p className="type-body-md">
            Thank you. We will call you on +{order.customerPhone} to arrange{" "}
            {order.deliveryMethod === "courier" ? "delivery" : "pickup"}.
          </p>
        </div>
      )}

      <ul className="divide-y border-y">
        {order.items.map((item) => (
          <li
            key={item.id}
            className="type-body-md flex justify-between gap-4 py-3"
          >
            <span>
              {item.quantity} × {item.productName}
            </span>
            <span className="type-mono-sm">
              {formatKes(item.unitPriceKes * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <div className="type-body-md flex justify-between">
        <span>
          {order.deliveryMethod === "courier"
            ? `Delivery to ${order.deliveryTown}`
            : site.pickup}
        </span>
        <span className="type-mono-sm">
          {order.deliveryMethod === "courier" ? "Agreed by phone" : "Free"}
        </span>
      </div>

      <div className="type-title-md flex justify-between">
        <span>Total</span>
        <span className="font-mono tabular-nums">
          {formatKes(order.totalKes)}
        </span>
      </div>
    </section>
  );
}
