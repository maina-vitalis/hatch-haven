import { auth } from "@/lib/auth";
import { withNext } from "@/lib/safe-next";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import "server-only";

export const getSession = cache(async () =>
  auth.api.getSession({ headers: await headers() }),
);

export async function requireUser(returnTo = "/") {
  const session = await getSession();

  if (!session) redirect(withNext("/sign-in", returnTo));

  return session.user;
}

export async function requireAdmin() {
  const user = await requireUser();

  if (user.role !== "admin") redirect("/");

  return user;
}
