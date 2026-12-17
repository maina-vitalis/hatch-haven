"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";

import { retryOrder } from "../actions";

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

      router.push(`/orders/${response.orderNumber}`);
    });
  }

  return (
    <div className="mt-4 flex flex-col gap-2">
      <Button className="h-11" disabled={pending} onClick={handleClick}>
        {pending ? "Sending M-Pesa Request…" : "Try Again"}
      </Button>
      {error && (
        <p role="alert" className="type-body-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
