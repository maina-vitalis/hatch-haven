import { db } from "@/db";
import { orderItems, orders, products } from "@/db/schema";
import { and, asc, eq, sql } from "drizzle-orm";
import "server-only";

type Transaction = Parameters<Parameters<typeof db.transaction>[0]>[0];

export async function cancelUnpaidOrder(tx: Transaction, orderId: string) {
  // Only the first call changes the order, so stock is never returned twice.
  const [cancelled] = await tx
    .update(orders)
    .set({ status: "cancelled" })
    .where(and(eq(orders.id, orderId), eq(orders.status, "pending_payment")))
    .returning({ id: orders.id });

  if (!cancelled) return;

  const items = await tx
    .select()
    .from(orderItems)
    .where(eq(orderItems.orderId, orderId))
    .orderBy(asc(orderItems.productId));

  for (const item of items) {
    await tx
      .update(products)
      .set({ stockQty: sql`${products.stockQty} + ${item.quantity}` })
      .where(eq(products.id, item.productId));
  }
}
