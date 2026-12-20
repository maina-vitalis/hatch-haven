import Link from "next/link";
import { ChevronRightIcon } from "lucide-react";

import { formatDate, formatKes } from "@/lib/format";

import type { getMyOrders } from "../queries";
import { OrderStatus } from "./order-status";

type Order = Awaited<ReturnType<typeof getMyOrders>>["orders"][number];

// "2 × Silkie, Brahma and 1 more": enough to recognise the order.
function itemSummary(items: Order["items"]) {
  const [first, second] = items;
  if (!first) return "";
  const head = `${first.quantity} × ${first.productName}`;
  if (!second) return head;
  const rest = items.length - 2;
  return rest > 0
    ? `${head}, ${second.productName} and ${rest} more`
    : `${head}, ${second.productName}`;
}

// One compact line per order; the whole row opens the order.
export function OrderRow({ order }: { order: Order }) {
  return (
    <li>
      <Link
        href={`/orders/${order.orderNumber}`}
        className="group grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 p-4 transition-colors hover:bg-muted sm:grid-cols-[minmax(0,1fr)_auto_auto_auto]"
      >
        <div className="min-w-0">
          <p className="type-mono-md">{order.orderNumber}</p>
          <p className="type-body-sm truncate text-muted-foreground">
            {formatDate(order.createdAt)} · {itemSummary(order.items)}
          </p>
        </div>
        <span className="justify-self-end sm:order-last">
          <ChevronRightIcon
            aria-hidden
            className="size-5 text-muted-foreground transition-transform group-hover:translate-x-0.5"
          />
        </span>
        <span className="type-mono-md">{formatKes(order.totalKes)}</span>
        <span className="justify-self-end">
          <OrderStatus status={order.status} />
        </span>
      </Link>
    </li>
  );
}
