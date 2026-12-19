import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { Button } from "@/components/ui/button";
import { AccountSkeleton } from "@/features/account/components/account-skeleton";
import { PasswordForm } from "@/features/account/components/password-form";
import { ProfileForm } from "@/features/account/components/profile-form";
import { getAccount } from "@/features/account/queries";
import { OrderCard } from "@/features/orders/components/order-card";
import { getMyOrders } from "@/features/orders/queries";

export const metadata: Metadata = {
  title: "My Account",
  robots: { index: false, follow: false },
};

const RECENT_ORDERS = 3;

export default function AccountPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-8">
      <h1 className="type-headline-lg border-b pb-4">My Account</h1>
      <Suspense fallback={<AccountSkeleton />}>
        <Account />
      </Suspense>
    </div>
  );
}

async function Account() {
  const [account, orders] = await Promise.all([getAccount(), getMyOrders()]);

  return (
    <>
      <section className="flex flex-col gap-4 border bg-card p-6">
        <h2 className="type-title-lg">Profile</h2>
        <ProfileForm name={account.name} email={account.email} />
      </section>

      <section className="flex flex-col gap-4 border bg-card p-6">
        <h2 className="type-title-lg">Password</h2>
        {account.hasPassword ? (
          <PasswordForm />
        ) : (
          <p className="type-body-md text-muted-foreground">
            You sign in with Google, so there is no password to change here.
            Manage your sign-in from your Google account.
          </p>
        )}
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="type-title-lg">Recent Orders</h2>
          {orders.length > RECENT_ORDERS && (
            <Button
              variant="outline"
              nativeButton={false}
              render={<Link href="/orders" />}
            >
              View All {orders.length} Orders
            </Button>
          )}
        </div>

        {orders.length === 0 ? (
          <div className="flex flex-col items-start gap-4">
            <p className="type-body-lg text-muted-foreground">
              You have not ordered anything yet.
            </p>
            <Button nativeButton={false} render={<Link href="/catalog" />}>
              Browse Birds
            </Button>
          </div>
        ) : (
          orders
            .slice(0, RECENT_ORDERS)
            .map((order) => <OrderCard key={order.id} order={order} />)
        )}
      </section>
    </>
  );
}
