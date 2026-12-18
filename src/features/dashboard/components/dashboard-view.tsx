import Link from "next/link";

import { OrderStatus } from "@/features/orders/components/order-status";
import { formatDate, formatKes } from "@/lib/format";

import { StatCard } from "./stat-card";
import type { Dashboard, MonthlyRevenue } from "../queries";
import { RevenueChart } from "./revenue-chart";

function compare(thisMonth: number, lastMonth: number) {
  if (lastMonth === 0) return "No sales last month to compare";

  const change = Math.round(((thisMonth - lastMonth) / lastMonth) * 100);
  return `${change >= 0 ? "+" : ""}${change}% on last month`;
}

type Props = { data: Dashboard; revenue: MonthlyRevenue };

export function DashboardView({ data, revenue }: Props) {
  return (
    <div className="flex flex-col gap-8">
      <section
        aria-label="Farm numbers"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        <StatCard
          label="Paid This Month"
          value={formatKes(data.revenue.thisMonth)}
          note={compare(data.revenue.thisMonth, data.revenue.lastMonth)}
        />
        <StatCard
          label="Orders to Send"
          value={String(data.toDispatch)}
          note="Paid or being prepared"
        />
        <StatCard
          label="Awaiting Payment"
          value={String(data.awaitingPayment)}
          note="Stock is held for these"
        />
        <StatCard
          label="Birds for Sale"
          value={String(data.birdsAvailable)}
          note="In the store and in stock"
        />
      </section>

      <section className="flex flex-col gap-1 border bg-card p-6">
        <h2 className="type-title-lg">Money Paid by Month</h2>
        <p className="type-body-sm text-muted-foreground">
          M-Pesa payments received over the last 6 months
        </p>
        <RevenueChart data={revenue} />
      </section>

      <div className="grid items-start gap-8 lg:grid-cols-3">
        <section className="flex flex-col gap-4 border bg-card p-6 lg:col-span-2">
          <div className="flex items-center justify-between gap-4">
            <h2 className="type-title-lg">Orders to Send</h2>
            <Link
              href="/admin/orders"
              className="type-label-lg text-primary hover:underline"
            >
              All Orders
            </Link>
          </div>
          {data.dispatchList.length === 0 ? (
            <p className="type-body-md text-muted-foreground">
              Nothing to send right now.
            </p>
          ) : (
            <ul className="divide-y border-y">
              {data.dispatchList.map((order) => (
                <li
                  key={order.id}
                  className="flex flex-wrap items-center justify-between gap-2 py-3"
                >
                  <div>
                    <p className="type-mono-sm">
                      {order.orderNumber} · {formatDate(order.createdAt)}
                    </p>
                    <p className="type-body-md">
                      {order.items
                        .map((item) => `${item.quantity} × ${item.productName}`)
                        .join(", ")}
                    </p>
                    <p className="type-body-sm text-muted-foreground">
                      {order.customerName} ·{" "}
                      {order.deliveryMethod === "courier"
                        ? order.deliveryTown
                        : "Farm pickup"}
                    </p>
                  </div>
                  <OrderStatus status={order.status} />
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="flex flex-col gap-4 border bg-card p-6">
          <h2 className="type-title-lg">Running Low</h2>
          {data.lowStock.length === 0 ? (
            <p className="type-body-md text-muted-foreground">
              Eggs and supplies are well stocked.
            </p>
          ) : (
            <ul className="divide-y border-y">
              {data.lowStock.map((product) => (
                <li
                  key={product.id}
                  className="flex items-center justify-between gap-4 py-3"
                >
                  <Link
                    href={`/admin/products/${product.id}`}
                    className="type-body-md hover:text-primary"
                  >
                    {product.name}
                  </Link>
                  <span className="type-mono-sm whitespace-nowrap">
                    {product.stockQty === 0
                      ? "Sold Out"
                      : `${product.stockQty} left`}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}
