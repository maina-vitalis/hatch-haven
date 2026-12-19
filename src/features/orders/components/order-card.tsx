import { site } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import { BirdIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatDate, formatKes } from "@/lib/format";
import { cn } from "@/lib/utils";

import { orderStatusLabels } from "../constants";
import type { getMyOrders } from "../queries";
import { OrderStatus } from "./order-status";

type Order = Awaited<ReturnType<typeof getMyOrders>>[number];

const steps = ["paid", "preparing", "dispatched", "completed"] as const;

export function OrderCard({ order }: { order: Order }) {
  const currentStep = steps.findIndex((step) => step === order.status);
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

      {currentStep >= 0 && (
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {steps.map((step, index) => (
            <li
              key={step}
              aria-current={index === currentStep ? "step" : undefined}
              className={cn(
                "type-label-sm border-t-2 pt-2",
                index <= currentStep
                  ? "border-primary text-foreground"
                  : "text-muted-foreground",
              )}
            >
              {index + 1}. {orderStatusLabels[step]}
            </li>
          ))}
        </ol>
      )}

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
