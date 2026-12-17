"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

const CHECK_EVERY_MS = 4_000;
const STOP_AFTER_MS = 3 * 60_000;

// Reloads the order from the server while the customer is paying.
export function PaymentWatcher() {
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => router.refresh(), CHECK_EVERY_MS);
    const stop = setTimeout(() => clearInterval(interval), STOP_AFTER_MS);

    return () => {
      clearInterval(interval);
      clearTimeout(stop);
    };
  }, [router]);

  return null;
}
