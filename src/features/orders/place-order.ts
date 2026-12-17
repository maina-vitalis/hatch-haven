import "server-only";

import { RESERVATION_MINUTES } from "./constants";
import type { CheckoutInput } from "./schemas";
import { db } from "@/db";
import { orderItems, orders, products } from "@/db/schema";
import { and, eq, gte, sql } from "drizzle-orm";

export class CheckoutError extends Error {}

export async function placeOrder(userId: string, input: CheckoutInput) {
  return db.transaction(async (tx) => {
    const found = await tx.query.products.findMany({
      where: {
        id: { in: input.items.map((item) => item.productId) },
        isPublished: true,
      },
      with: { hatchingEggBatch: true },
    });

    // Always the same order, so two checkouts cannot block each other.
    const items = input.items.toSorted((a, b) =>
      a.productId.localeCompare(b.productId),
    );

    let subtotalKes = 0;
    const lines = [];

    for (const { productId, quantity } of items) {
      const product = found.find((p) => p.id === productId);

      if (!product) {
        throw new CheckoutError("An item in your crate is no longer for sale.");
      }

      const minimum = product.hatchingEggBatch?.minOrderEggs ?? 1;

      if (quantity < minimum) {
        throw new CheckoutError(`${product.name}: the minimum is ${minimum}.`);
      }

      const [reserved] = await tx
        .update(products)
        .set({
          stockQty: sql`${products.stockQty} - ${quantity}`,
        })
        .where(
          and(eq(products.id, productId), gte(products.stockQty, quantity)),
        )
        .returning({ priceKes: products.priceKes });

      if (!reserved) {
        throw new CheckoutError(
          `${product.name} is no longer available in that quantity.`,
        );
      }

      subtotalKes += reserved.priceKes * quantity;
      lines.push({
        productId,
        productName: product.name,
        quantity,
        unitPriceKes: reserved.priceKes,
      });
    }

    const isCourier = input.deliveryMethod === "courier";
    // Delivery is agreed by phone after the order, so it is not charged here.
    const shippingKes = 0;
    const year = new Date().getFullYear();

    const [order] = await tx
      .insert(orders)
      .values({
        orderNumber: sql`'HH-' || ${year}::text || '-' || lpad(nextval('order_number_seq')::text, 4, '0')`,
        userId,
        customerName: input.customerName,
        customerPhone: input.customerPhone,
        deliveryMethod: input.deliveryMethod,
        deliveryTown: isCourier ? input.deliveryTown : null,
        deliveryNotes: input.deliveryNotes || null,
        subtotalKes,
        shippingKes,
        totalKes: subtotalKes + shippingKes,
        reservedUntil: new Date(Date.now() + RESERVATION_MINUTES * 60_000),
      })
      .returning({
        id: orders.id,
        orderNumber: orders.orderNumber,
        customerPhone: orders.customerPhone,
        totalKes: orders.totalKes,
      });

    await tx
      .insert(orderItems)
      .values(lines.map((line) => ({ ...line, orderId: order.id })));

    return order;
  });
}
