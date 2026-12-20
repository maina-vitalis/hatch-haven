import { site } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { BirdIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatDate, formatKes } from "@/lib/format";

import type { getMyOrders } from "../queries";
import { OrderProgress } from "./order-progress";
import { OrderStatus } from "./order-status";

type Order = Awaited<ReturnType<typeof getMyOrders>>["orders"][number];

export function OrderCard({ order }: { order: Order }) {
  const payment = order.payments[0];
  const receipt = payment?.reference ?? payment?.mpesaReceiptNumber;

  return (
    <article className="flex flex-col gap-4 border bg-card p-6">
      <div className="flex flex-wrap items-start justify-between gap-2 border-b pb-4">
        <div>
          <h2 className="type-mono-md">{order.orderNumber}</h2>
          <p className="type-body-sm text-muted-foreground">
            {formatDate(order.createdAt)} ·{" "}
            {order.deliveryMethod === "courier"
              ? `Delivery to ${order.deliveryTown}`
              : site.pickup}
          </p>
          {receipt && (
            <p className="type-body-sm text-muted-foreground">
              Payment ref {receipt}
            </p>
          )}
        </div>
        <OrderStatus status={order.status} />
      </div>

      <ul className="flex flex-col gap-3">
        {order.items.map((item) => (
          <li key={item.id} className="flex items-center gap-4">
            <div className="relative flex size-16 shrink-0 items-center justify-center overflow-hidden border bg-muted">
              {item.product.images[0] ? (
                <Image
                  src={item.product.images[0]}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-cover"
                />
              ) : (
                <BirdIcon className="size-6 text-muted-foreground" />
              )}
            </div>
            <div>
              <p className="type-title-md">{item.productName}</p>
              <p className="type-body-sm text-muted-foreground">
                Quantity: {item.quantity}
              </p>
            </div>
          </li>
        ))}
      </ul>

      <OrderProgress status={order.status} />

      <div className="flex items-center justify-between border-t pt-4">
        <span className="type-mono-md">{formatKes(order.totalKes)}</span>
        <Button
          variant="outline"
          nativeButton={false}
          render={<Link href={`/orders/${order.orderNumber}`} />}
        >
          View Order
        </Button>
      </div>
    </article>
  );
}
