import "server-only";

import { db } from "@/db";
import { requireUser } from "@/features/auth/guard";

export async function getMyOrder(orderNumber: string) {
  const user = await requireUser();

  return db.query.orders.findFirst({
    where: { orderNumber, userId: user.id },
    with: {
      items: true,
      payments: {
        columns: { status: true },
        orderBy: { createdAt: "desc" },
        limit: 1,
      },
    },
  });
}
