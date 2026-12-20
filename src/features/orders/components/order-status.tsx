import {
  CircleCheckBigIcon,
  CircleXIcon,
  ClockIcon,
  PackageIcon,
  TruckIcon,
  WalletIcon,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";

import { orderStatusLabels, type OrderStatusValue } from "../constants";

// One look per status, so a long list can be scanned by colour alone.
export const orderStatusStyles: Record<
  OrderStatusValue,
  { icon: LucideIcon; className: string }
> = {
  pending_payment: {
    icon: ClockIcon,
    className: "border-warning bg-warning-muted text-warning-muted-foreground",
  },
  paid: {
    icon: WalletIcon,
    className: "border-primary bg-primary-muted text-primary-muted-foreground",
  },
  preparing: {
    icon: PackageIcon,
    className: "border-clay bg-clay-muted text-clay-muted-foreground",
  },
  dispatched: {
    icon: TruckIcon,
    className: "border-primary bg-primary text-primary-foreground",
  },
  completed: {
    icon: CircleCheckBigIcon,
    className: "border-success bg-success-muted text-success-muted-foreground",
  },
  cancelled: {
    icon: CircleXIcon,
    className: "border-border bg-muted text-muted-foreground",
  },
};

export function OrderStatus({ status }: { status: OrderStatusValue }) {
  const { icon: Icon, className } = orderStatusStyles[status];

  return (
    <span
      className={cn(
        "type-label-md inline-flex items-center gap-1.5 border px-2 py-1 whitespace-nowrap",
        className,
      )}
    >
      <Icon aria-hidden className="size-3.5 shrink-0" />
      {orderStatusLabels[status]}
    </span>
  );
}
