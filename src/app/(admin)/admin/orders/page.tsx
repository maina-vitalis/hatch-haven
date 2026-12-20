import type { Metadata } from "next";
import { Suspense } from "react";

import { PageLinks } from "@/components/page-links";
import { TableSkeleton } from "@/components/table-skeleton";
import { AdminOrdersTable } from "@/features/orders/components/admin-orders-table";
import { OrderSearch } from "@/features/orders/components/order-search";
import { OrderStatusTabs } from "@/features/orders/components/order-status-tabs";
import { orderListHref } from "@/features/orders/list-href";
import { getAllOrders } from "@/features/orders/queries";
import { orderListSchema } from "@/features/orders/schemas";

export const metadata: Metadata = { title: "Orders" };

const PATH = "/admin/orders";

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function AdminOrdersPage({ searchParams }: Props) {
  return (
    <div className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <h1 className="type-headline-lg">Orders</h1>
      <Suspense fallback={<TableSkeleton />}>
        <Orders searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Orders({ searchParams }: Props) {
  const filters = orderListSchema.parse(await searchParams);
  const { orders, counts, all, total, page, totalPages } =
    await getAllOrders(filters);

  return (
    <div className="flex flex-col gap-4">
      <OrderStatusTabs path={PATH} filters={filters} counts={counts} all={all} />
      <OrderSearch
        path={PATH}
        filters={filters}
        placeholder="Order number, name or phone"
      />
      <p className="type-body-sm text-muted-foreground" aria-live="polite">
        {total === 0
          ? "No orders match."
          : `${total} ${total === 1 ? "order" : "orders"} · page ${page} of ${totalPages}`}
      </p>
      {orders.length > 0 && <AdminOrdersTable orders={orders} />}
      <PageLinks
        page={page}
        totalPages={totalPages}
        scroll={false}
        href={(value) => orderListHref(PATH, filters, value)}
      />
    </div>
  );
}
