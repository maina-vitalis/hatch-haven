import { cn } from "@/lib/utils";

import { orderStatusLabels } from "../constants";

type Status = keyof typeof orderStatusLabels;

export function OrderStatus({ status }: { status: Status }) {
  return (
    <span
      className={cn(
        "type-label-md px-2 py-1",
        status === "pending_payment"
          ? "bg-warning-muted text-warning-muted-foreground"
          : status === "cancelled"
            ? "bg-muted text-muted-foreground"
            : "bg-success-muted text-success-muted-foreground",
      )}
    >
      {orderStatusLabels[status]}
    </span>
  );
}
