"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

import { openPaystack } from "@/features/payment/open-paystack";

import { confirmPayment, retryOrder } from "../actions";

export function RetryButton({ orderNumber }: { orderNumber: string }) {
  const router = useRouter();
  const [error, setError] = useState("");
  const [pending, startTransition] = useTransition();

  function handleClick() {
    setError("");

    startTransition(async () => {
      const response = await retryOrder(orderNumber);

      if ("error" in response) {
        setError(response.error);
        return;
      }

      const { orderNumber: next, accessCode } = response;
      const goToOrder = () => router.push(`/orders/${next}`);

      if (!accessCode) return goToOrder();

      await openPaystack(accessCode, {
        onSuccess: async () => {
          await confirmPayment(next);
          goToOrder();
        },
        onCancel: goToOrder,
      });
    });
  }

  return (
    <div className="mt-4 flex flex-col gap-2">
      <Button className="h-11" disabled={pending} onClick={handleClick}>
        {pending ? "Starting Payment…" : "Try Again"}
      </Button>
      {error && (
        <p role="alert" className="type-body-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
