import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { DashboardView } from "@/features/dashboard/components/dashboard-view";
import { getDashboard, getMonthlyRevenue } from "@/features/dashboard/queries";

export const metadata: Metadata = {
  title: "Dashboard | Hatch Haven Admin",
};

export default function DashboardPage() {
  return (
    <div className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <h1 className="type-headline-lg">Farm Overview</h1>
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Dashboard />
      </Suspense>
    </div>
  );
}

async function Dashboard() {
  const [data, revenue] = await Promise.all([
    getDashboard(),
    getMonthlyRevenue(),
  ]);
  return <DashboardView data={data} revenue={revenue} />;
}
