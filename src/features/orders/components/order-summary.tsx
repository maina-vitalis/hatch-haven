import { formatKes } from "@/lib/format";

import { orderStatusLabels } from "../constants";
import type { getMyOrder } from "../queries";

type Order = NonNullable<Awaited<ReturnType<typeof getMyOrder>>>;

export function OrderSummary({ order }: { order: Order }) {
  return (
    <section className="flex flex-col gap-6 border bg-card p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="type-headline-md">Order {order.orderNumber}</h1>
        <span className="type-label-md bg-warning-muted px-2 py-1 text-warning-muted-foreground">
          {orderStatusLabels[order.status]}
        </span>
      </div>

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
            : "Farm pickup in Ruai"}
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
