import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { PageLinks } from "@/components/page-links";
import { Button } from "@/components/ui/button";
import { OrderRow } from "@/features/orders/components/order-row";
import { OrderStatusTabs } from "@/features/orders/components/order-status-tabs";
import { OrderListSkeleton } from "@/features/orders/components/order-skeletons";
import { orderListHref } from "@/features/orders/list-href";
import { getMyOrders } from "@/features/orders/queries";
import { orderListSchema } from "@/features/orders/schemas";

export const metadata: Metadata = {
  title: "My Orders",
  robots: { index: false, follow: false },
};

const PATH = "/orders";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function OrdersPage({ searchParams }: Props) {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 px-4 py-8">
      <h1 className="type-headline-lg border-b pb-4">My Orders</h1>
      <Suspense fallback={<OrderListSkeleton />}>
        <Orders searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Orders({ searchParams }: Props) {
  // Customers filter by status only; search is for the admin list.
  const { status, page: requested } = orderListSchema.parse(await searchParams);
  const filters = { status, page: requested };
  const { orders, counts, all, page, totalPages } = await getMyOrders(filters);

  if (all === 0) {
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

  return (
    <div className="flex flex-col gap-4">
      <OrderStatusTabs
        path={PATH}
        filters={filters}
        counts={counts}
        all={all}
        hideEmpty
      />
      {orders.length > 0 ? (
        <ul className="divide-y border bg-card">
          {orders.map((order) => (
            <OrderRow key={order.id} order={order} />
          ))}
        </ul>
      ) : (
        <p className="type-body-lg text-muted-foreground">
          No orders with this status.
        </p>
      )}
      <PageLinks
        page={page}
        totalPages={totalPages}
        href={(value) => orderListHref(PATH, filters, value)}
      />
    </div>
  );
}
