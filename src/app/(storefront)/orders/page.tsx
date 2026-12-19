import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { Button } from "@/components/ui/button";
import { OrdersSkeleton } from "@/features/orders/components/order-skeletons";
import { OrderCard } from "@/features/orders/components/order-card";
import { getMyOrders } from "@/features/orders/queries";

export const metadata: Metadata = {
  title: "My Orders",
  robots: { index: false, follow: false },
};

export default function OrdersPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      <h1 className="type-headline-lg border-b pb-4">My Orders</h1>
      <Suspense fallback={<OrdersSkeleton />}>
        <Orders />
      </Suspense>
    </div>
  );
}

async function Orders() {
  const orders = await getMyOrders();

  if (orders.length === 0) {
    return (
      <div className="flex flex-col items-start gap-4">
        <p className="type-body-lg text-muted-foreground">
          You have not ordered anything yet.
        </p>
        <Button nativeButton={false} render={<Link href="/catalog" />}>
          Browse Birds
        </Button>
      </div>
    );
  }

  return orders.map((order) => <OrderCard key={order.id} order={order} />);
}
