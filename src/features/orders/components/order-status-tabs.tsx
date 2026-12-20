import Link from "next/link";

import { cn } from "@/lib/utils";

import {
  orderStatusLabels,
  orderStatuses,
  type OrderStatusValue,
} from "../constants";
import { orderListHref } from "../list-href";
import type { OrderListFilters } from "../schemas";
import { orderStatusStyles } from "./order-status";

type Props = {
  path: string;
  filters: OrderListFilters;
  counts: Record<OrderStatusValue, number>;
  all: number;
  // Hide statuses with no orders (the customer view); admins see every tab.
  hideEmpty?: boolean;
};

const tabClass =
  "type-label-lg inline-flex h-10 shrink-0 items-center gap-2 border px-3 whitespace-nowrap transition-colors hover:border-primary";

// A filter link per status with its count. Changing tab goes back to page 1.
export function OrderStatusTabs({ path, filters, counts, all, hideEmpty }: Props) {
  const statuses = orderStatuses.filter(
    (status) => !hideEmpty || counts[status] > 0 || filters.status === status,
  );

  return (
    <nav aria-label="Filter by status" className="-mx-1 overflow-x-auto px-1 pb-1">
      <ul className="flex gap-2">
        <li>
          <Link
            href={orderListHref(path, { q: filters.q })}
            scroll={false}
            aria-current={!filters.status ? "page" : undefined}
            className={cn(
              tabClass,
              !filters.status && "border-foreground bg-foreground text-background",
            )}
          >
            All
            <span className="type-mono-sm">{all}</span>
          </Link>
        </li>
        {statuses.map((status) => {
          const active = filters.status === status;
          const { icon: Icon, className } = orderStatusStyles[status];

          return (
            <li key={status}>
              <Link
                href={orderListHref(path, { status, q: filters.q })}
                scroll={false}
                aria-current={active ? "page" : undefined}
                className={cn(tabClass, active && className)}
              >
                <Icon aria-hidden className="size-4" />
                {orderStatusLabels[status]}
                <span className="type-mono-sm">{counts[status]}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
