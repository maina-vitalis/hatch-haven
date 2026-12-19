"use client";

import { useState, useTransition } from "react";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

import { advanceOrder, cancelOrder } from "../admin-actions";
import { nextOrderStatus, orderStatusLabels } from "../constants";

type Props = {
  orderId: string;
  orderNumber: string;
  status: keyof typeof orderStatusLabels;
};

export function AdminOrderActions({ orderId, orderNumber, status }: Props) {
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function run(action: () => Promise<{ error?: string }>) {
    setError("");
    startTransition(async () => {
      const response = await action();
      setError(response.error ?? "");
    });
  }

  if (status === "pending_payment") {
    return (
      <AlertDialog>
        <AlertDialogTrigger render={<Button variant="destructive" />}>
          Cancel
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel {orderNumber}?</AlertDialogTitle>
            <AlertDialogDescription>
              Check the Paystack dashboard first, in case the customer has paid.
              The items go back into stock.
            </AlertDialogDescription>
          </AlertDialogHeader>
          {error && (
            <p role="alert" className="type-body-sm text-destructive">
              {error}
            </p>
          )}
          <AlertDialogFooter>
            <AlertDialogCancel>Keep Order</AlertDialogCancel>
            <AlertDialogAction
              variant="destructive"
              disabled={pending}
              onClick={() => run(() => cancelOrder(orderId))}
            >
              {pending ? "Cancelling…" : "Cancel Order"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  if (status === "completed" || status === "cancelled") return null;

  return (
    <div className="flex flex-col items-start gap-1">
      <Button
        variant="outline"
        disabled={pending}
        onClick={() => run(() => advanceOrder({ orderId, from: status }))}
      >
        Mark as {orderStatusLabels[nextOrderStatus[status]]}
      </Button>
      {error && (
        <p role="alert" className="type-body-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
