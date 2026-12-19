import "server-only";

import { db } from "@/db";
import { requireAdmin, requireUser } from "@/features/auth/guard";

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

export async function getMyOrders() {
  const user = await requireUser();

  return db.query.orders.findMany({
    where: { userId: user.id },
    orderBy: { createdAt: "desc" },
    limit: 50,
    with: {
      items: { with: { product: { columns: { images: true } } } },
      payments: {
        columns: { reference: true, mpesaReceiptNumber: true },
        where: { status: "success" },
        limit: 1,
      },
    },
  });
}

export async function getAllOrders() {
  await requireAdmin();

  return db.query.orders.findMany({
    orderBy: { createdAt: "desc" },
    limit: 100,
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
}
