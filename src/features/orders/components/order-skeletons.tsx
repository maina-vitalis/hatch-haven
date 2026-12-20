import { Loading } from "@/components/loading";
import { Skeleton } from "@/components/ui/skeleton";

// Same shape as OrderCard: header, item rows, progress steps and a footer.
function OrderCardSkeleton() {
  return (
    <div className="flex flex-col gap-4 border bg-card p-6">
      <div className="flex items-start justify-between gap-2 border-b pb-4">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-5 w-32" />
          <Skeleton className="h-4 w-56 max-w-full" />
        </div>
        <Skeleton className="h-7 w-24" />
      </div>
      <div className="flex items-center gap-4">
        <Skeleton className="size-16 shrink-0" />
        <div className="flex flex-col gap-2">
          <Skeleton className="h-5 w-40" />
          <Skeleton className="h-4 w-20" />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-6 w-full" />
        ))}
      </div>
      <div className="flex items-center justify-between border-t pt-4">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="h-8 w-28" />
      </div>
    </div>
  );
}

export function OrdersSkeleton({ count = 3 }) {
  return (
    <Loading label="Loading orders" className="flex flex-col gap-6">
      {Array.from({ length: count }, (_, index) => (
        <OrderCardSkeleton key={index} />
      ))}
    </Loading>
  );
}

// Same shape as the /orders page: status tabs, then compact rows.
export function OrderListSkeleton({ rows = 6 }) {
  return (
    <Loading label="Loading orders" className="flex flex-col gap-4">
      <div className="flex gap-2">
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className="h-10 w-28" />
        ))}
      </div>
      <div className="divide-y border bg-card">
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="flex items-center gap-4 p-4">
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-4 w-64 max-w-full" />
            </div>
            <Skeleton className="h-5 w-20" />
            <Skeleton className="h-7 w-28" />
          </div>
        ))}
      </div>
    </Loading>
  );
}
