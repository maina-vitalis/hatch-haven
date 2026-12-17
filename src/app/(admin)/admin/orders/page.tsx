import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { AdminOrdersTable } from "@/features/orders/components/admin-orders-table";
import { getAllOrders } from "@/features/orders/queries";

export const metadata: Metadata = { title: "Orders | Hatch Haven Admin" };

export default function AdminOrdersPage() {
  return (
    <main className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <h1 className="type-headline-lg">Orders</h1>
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Orders />
      </Suspense>
    </main>
  );
}

async function Orders() {
  const orders = await getAllOrders();

  if (orders.length === 0) {
    return <p className="type-body-lg text-muted-foreground">No orders yet.</p>;
  }

  return <AdminOrdersTable orders={orders} />;
}
