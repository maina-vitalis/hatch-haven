import { Loading } from "@/components/loading";
import { Skeleton } from "@/components/ui/skeleton";

// Same panel as EggClutches: copy on the left, two egg tiles on the right.
export function EggClutchesSkeleton() {
  return (
    <Loading
      label="Loading hatching eggs"
      className="grid items-center gap-6 border bg-card p-6 shadow-sm lg:grid-cols-12 lg:p-8"
    >
      <div className="flex flex-col gap-3 lg:col-span-7">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-8 w-80 max-w-full" />
        <Skeleton className="h-5 w-full max-w-prose" />
        <Skeleton className="h-5 w-2/3 max-w-prose" />
        <Skeleton className="mt-2 h-11 w-52" />
      </div>
      <div className="grid grid-cols-2 gap-4 lg:col-span-5">
        {Array.from({ length: 2 }, (_, index) => (
          <div key={index} className="flex flex-col gap-2 border p-3">
            <Skeleton className="aspect-square w-full" />
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
          </div>
        ))}
      </div>
    </Loading>
  );
}
