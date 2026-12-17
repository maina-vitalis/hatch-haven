import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { requireAdmin } from "@/features/auth/guard";

export const metadata: Metadata = {
  title: "Dashboard | Hatch Haven Admin",
};

export default function DashboardPage() {
  return (
    <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 lg:p-8">
      <Suspense fallback={<Skeleton className="h-12 w-72" />}>
        <Welcome />
      </Suspense>
    </div>
  );
}

async function Welcome() {
  const admin = await requireAdmin();

  return <h1 className="type-headline-lg">Welcome, {admin.name}</h1>;
}
