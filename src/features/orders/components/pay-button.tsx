"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { formatKes } from "@/lib/format";

import { openPaystack } from "@/features/payment/open-paystack";

import { confirmPayment } from "../actions";

export function PayButton({
  orderNumber,
  accessCode,
  totalKes,
}: {
  orderNumber: string;
  accessCode: string;
  totalKes: number;
}) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);

  async function handleClick() {
    setBusy(true);

    await openPaystack(accessCode, {
      onSuccess: async () => {
        await confirmPayment(orderNumber);
        router.refresh();
        setBusy(false);
      },
      onCancel: () => setBusy(false),
    });
  }

  return (
    <Button className="mt-4 h-11" disabled={busy} onClick={handleClick}>
      {busy ? "Waiting for Payment…" : `Pay ${formatKes(totalKes)}`}
    </Button>
  );
}
