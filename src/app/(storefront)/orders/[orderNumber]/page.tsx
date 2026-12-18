import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { OrderSummary } from "@/features/orders/components/order-summary";
import { getMyOrder } from "@/features/orders/queries";

export const metadata: Metadata = {
  title: "Your Order",
  robots: { index: false, follow: false },
};

type Props = { params: Promise<{ orderNumber: string }> };

export default function OrderPage({ params }: Props) {
  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8">
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Order params={params} />
      </Suspense>
    </div>
  );
}

async function Order({ params }: Props) {
  const { orderNumber } = await params;
  const order = await getMyOrder(orderNumber);

  if (!order) notFound();

  return <OrderSummary order={order} />;
}
