import "server-only";

import { db } from "@/db";
import { requireUser } from "@/features/auth/guard";

// Accounts that signed up with Google only have no password to change.
export async function getAccount() {
  const user = await requireUser("/account");

  const credential = await db.query.account.findFirst({
    where: { userId: user.id, providerId: "credential" },
    columns: { id: true },
  });

  return {
    name: user.name,
    email: user.email,
    hasPassword: !!credential,
  };
}
