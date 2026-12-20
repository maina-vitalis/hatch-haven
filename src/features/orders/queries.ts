import "server-only";

import { and, count, eq, ilike, or, sql } from "drizzle-orm";

import { db } from "@/db";
import { orders } from "@/db/schema";
import { requireAdmin, requireUser } from "@/features/auth/guard";

import { orderStatuses, type OrderStatusValue } from "./constants";
import type { OrderListFilters } from "./schemas";

const MY_ORDERS_PAGE_SIZE = 10;
const ADMIN_ORDERS_PAGE_SIZE = 25;

type ListFilters = OrderListFilters & { userId?: string };

// % and _ are wildcards in LIKE, so escape them to search for the characters.
function contains(value: string) {
  return `%${value.replace(/[\\%_]/g, "\\$&")}%`;
}

// Matches the order number, the name, or the phone however it was typed:
// 0712 345, +254712345 and 712345 all find 254712345678.
function searchSql(table: typeof orders, q?: string) {
  if (!q) return undefined;

  const digits = q.replace(/[\s()+-]/g, "");
  const phone = /^\d+$/.test(digits) ? digits.replace(/^(?:254|0)/, "") : "";

  return or(
    ilike(table.orderNumber, contains(q)),
    ilike(table.customerName, contains(q)),
    phone.length >= 3 ? ilike(table.customerPhone, contains(phone)) : undefined,
  );
}

// Takes the table, because relational queries give it an alias ("d0").
function listWhere(
  table: typeof orders,
  { userId, status, q }: Omit<ListFilters, "page">,
) {
  return and(
    userId ? eq(table.userId, userId) : undefined,
    status ? eq(table.status, status) : undefined,
    searchSql(table, q),
  );
}

// The same filters for db.query. A RAW filter must use the aliased table it
// is given, not `orders`, or Postgres rejects the query.
function whereClause(filters: Omit<ListFilters, "page">) {
  return {
    where: {
      RAW: (table: typeof orders) => listWhere(table, filters) ?? sql`true`,
    },
  };
}

// How many orders each status has (search applied, status tab ignored), and
// the page to show. The page is clamped, so ?page=99 shows the last page.
async function pageOf(filters: ListFilters, pageSize: number) {
  const { status, page: requested, ...rest } = filters;

  const rows = await db
    .select({ status: orders.status, total: count() })
    .from(orders)
    .where(listWhere(orders, rest))
    .groupBy(orders.status);

  const counts = Object.fromEntries(
    orderStatuses.map((value) => [
      value,
      rows.find((row) => row.status === value)?.total ?? 0,
    ]),
  ) as Record<OrderStatusValue, number>;

  const all = rows.reduce((sum, row) => sum + row.total, 0);
  const total = status ? counts[status] : all;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const page = Math.min(requested, totalPages);

  return {
    counts,
    all,
    total,
    page,
    totalPages,
  };
}

export async function getMyOrder(orderNumber: string) {
  const user = await requireUser();

  return db.query.orders.findFirst({
    where: { orderNumber, userId: user.id },
    with: {
      items: true,
      payments: {
        columns: { status: true, reference: true, accessCode: true },
        orderBy: { createdAt: "desc" },
        limit: 1,
      },
    },
  });
}

export async function getMyOrders(
  filters: OrderListFilters = { page: 1 },
  pageSize = MY_ORDERS_PAGE_SIZE,
) {
  const user = await requireUser();
  const mine = { ...filters, userId: user.id };
  const paging = await pageOf(mine, pageSize);

  const rows = await db.query.orders.findMany({
    ...whereClause(mine),
    orderBy: { createdAt: "desc", id: "asc" },
    limit: pageSize,
    offset: (paging.page - 1) * pageSize,
    with: {
      items: { with: { product: { columns: { images: true } } } },
      payments: {
        columns: { reference: true, mpesaReceiptNumber: true },
        where: { status: "success" },
        limit: 1,
      },
    },
  });

  return { ...paging, orders: rows };
}

export async function getAllOrders(filters: OrderListFilters) {
  await requireAdmin();
  const paging = await pageOf(filters, ADMIN_ORDERS_PAGE_SIZE);

  const rows = await db.query.orders.findMany({
    ...whereClause(filters),
    orderBy: { createdAt: "desc", id: "asc" },
    limit: ADMIN_ORDERS_PAGE_SIZE,
    offset: (paging.page - 1) * ADMIN_ORDERS_PAGE_SIZE,
    with: {
      items: true,
      payments: {
        columns: {
          status: true,
          reference: true,
          channel: true,
          mpesaReceiptNumber: true,
          resultDesc: true,
        },
        orderBy: { createdAt: "desc" },
        limit: 1,
      },
    },
  });

  return { ...paging, orders: rows };
}
