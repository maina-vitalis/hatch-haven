import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { requireUser } from "@/features/auth/guard";
import { CheckoutForm } from "@/features/orders/components/checkout-form";

export const metadata: Metadata = {
  title: "Checkout",
  robots: { index: false, follow: false },
};

export default function CheckoutPage() {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-8 lg:px-8">
      <h1 className="type-headline-lg">Checkout</h1>
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Checkout />
      </Suspense>
    </div>
  );
}

async function Checkout() {
  const user = await requireUser("/checkout");

  return <CheckoutForm name={user.name} />;
}
