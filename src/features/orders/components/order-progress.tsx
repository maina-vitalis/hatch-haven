import { cn } from "@/lib/utils";

import { orderStatusLabels, type OrderStatusValue } from "../constants";

const steps = ["paid", "preparing", "dispatched", "completed"] as const;

// Paid → Preparing → Dispatched → Completed. Nothing for unpaid or cancelled.
export function OrderProgress({ status }: { status: OrderStatusValue }) {
  const currentStep = steps.findIndex((step) => step === status);

  if (currentStep < 0) return null;

  return (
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
  );
}
