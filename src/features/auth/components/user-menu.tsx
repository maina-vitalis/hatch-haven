import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";

import { getSession } from "../guard";
import { UserDropdown } from "./user-dropdown";

export async function UserMenu() {
  const session = await getSession();

  if (!session) {
    return (
      <Link href="/sign-in" className={buttonVariants({ variant: "outline" })}>
        Sign In
      </Link>
    );
  }

  return (
    <UserDropdown
      name={session.user.name}
      isAdmin={session.user.role === "admin"}
    />
  );
}
