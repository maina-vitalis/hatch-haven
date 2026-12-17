"use server";

import { refresh } from "next/cache";
import { and, eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { orders } from "@/db/schema";
import { requireAdmin } from "@/features/auth/guard";

import { cancelUnpaidOrder } from "./cancel-order";
import { nextOrderStatus } from "./constants";

type Result = { error?: string };

const advanceSchema = z.object({
  orderId: z.uuid(),
  from: z.enum(["paid", "preparing", "dispatched"]),
});

export async function advanceOrder(input: unknown): Promise<Result> {
  await requireAdmin();
  const result = advanceSchema.safeParse(input);

  if (!result.success) return { error: "This order cannot be changed." };

  const { orderId, from } = result.data;

  // Checking the old status stops a double click from skipping a step.
  const updated = await db
    .update(orders)
    .set({ status: nextOrderStatus[from] })
    .where(and(eq(orders.id, orderId), eq(orders.status, from)))
    .returning({ id: orders.id });

  refresh();

  return updated.length > 0 ? {} : { error: "This order was already changed." };
}

export async function cancelOrder(orderId: unknown): Promise<Result> {
  await requireAdmin();
  const id = z.uuid().safeParse(orderId);

  if (!id.success) return { error: "This order cannot be cancelled." };

  const order = await db.query.orders.findFirst({ where: { id: id.data } });

  if (order?.status !== "pending_payment") {
    return { error: "Only unpaid orders can be cancelled." };
  }

  if (order.reservedUntil > new Date()) {
    return { error: "The customer may still be paying. Try again later." };
  }

  await db.transaction((tx) => cancelUnpaidOrder(tx, order.id));
  refresh();

  return {};
}
