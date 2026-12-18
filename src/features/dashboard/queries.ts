import "server-only";

import { and, asc, count, eq, gt, lte, ne, sql, sum } from "drizzle-orm";

import { db } from "@/db";
import { orders, payments, products } from "@/db/schema";
import { requireAdmin } from "@/features/auth/guard";

// Months start at midnight in Kenya, not at midnight UTC.
const monthStart = sql`date_trunc('month', now() at time zone 'Africa/Nairobi') at time zone 'Africa/Nairobi'`;
const lastMonthStart = sql`(date_trunc('month', now() at time zone 'Africa/Nairobi') - interval '1 month') at time zone 'Africa/Nairobi'`;

const LOW_STOCK = 5;

export async function getDashboard() {
  await requireAdmin();

  const [revenue, orderCounts, birds, lowStock, toDispatch] = await Promise.all(
    [
      db
        .select({
          thisMonth:
            sql`coalesce(sum(${payments.amountKes}) filter (where ${payments.paidAt} >= ${monthStart}), 0)`.mapWith(
              Number,
            ),
          lastMonth:
            sql`coalesce(sum(${payments.amountKes}) filter (where ${payments.paidAt} >= ${lastMonthStart} and ${payments.paidAt} < ${monthStart}), 0)`.mapWith(
              Number,
            ),
        })
        .from(payments)
        .where(eq(payments.status, "success")),

      db
        .select({ status: orders.status, total: count() })
        .from(orders)
        .groupBy(orders.status),

      db
        .select({ total: sum(products.stockQty).mapWith(Number) })
        .from(products)
        .where(
          and(
            eq(products.category, "bird"),
            eq(products.isPublished, true),
            gt(products.stockQty, 0),
          ),
        ),

      db
        .select({
          id: products.id,
          name: products.name,
          stockQty: products.stockQty,
        })
        .from(products)
        .where(
          and(
            eq(products.isPublished, true),
            ne(products.category, "bird"),
            lte(products.stockQty, LOW_STOCK),
          ),
        )
        .orderBy(asc(products.stockQty)),

      db.query.orders.findMany({
        where: { status: { in: ["paid", "preparing"] } },
        orderBy: { createdAt: "asc" },
        limit: 8,
        with: { items: { columns: { productName: true, quantity: true } } },
      }),
    ],
  );

  const countOf = (status: (typeof orderCounts)[number]["status"]) =>
    orderCounts.find((row) => row.status === status)?.total ?? 0;

  return {
    revenue: revenue[0],
    birdsAvailable: birds[0]?.total ?? 0,
    toDispatch: countOf("paid") + countOf("preparing"),
    awaitingPayment: countOf("pending_payment"),
    lowStock,
    dispatchList: toDispatch,
  };
}

export type Dashboard = Awaited<ReturnType<typeof getDashboard>>;

// One row for each of the last 6 months, including months with no sales.
export async function getMonthlyRevenue() {
  await requireAdmin();

  const result = await db.execute<{ month: string; totalKes: string }>(
    sql`select
          to_char(month, 'YYYY-MM') as "month",
          coalesce(sum(${payments.amountKes}), 0) as "totalKes"
        from generate_series(
          date_trunc('month', now() at time zone 'Africa/Nairobi') - interval '5 months',
          date_trunc('month', now() at time zone 'Africa/Nairobi'),
          interval '1 month'
    ) as month
      left join ${payments}
        on ${payments.status} = 'success'
        and ${payments.paidAt} at time zone 'Africa/Nairobi' >= month
        and ${payments.paidAt} at time zone 'Africa/Nairobi' < month + interval '1 month'
      group by month
      order by month
    `,
  );

  return result.rows.map((row) => ({
    month: row.month,
    totalKes: Number(row.totalKes),
  }));
}

export type MonthlyRevenue = Awaited<ReturnType<typeof getMonthlyRevenue>>;
