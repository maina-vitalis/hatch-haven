import { Loading } from "@/components/loading";
import { Skeleton } from "@/components/ui/skeleton";

// The admin tables: a search box, a header row, and rows of cells.
export function TableSkeleton({ rows = 8, columns = 5 }) {
  return (
    <Loading label="Loading table" className="flex flex-col gap-4">
      <Skeleton className="h-10 w-full max-w-sm" />
      <div className="border bg-card">
        <div className="flex gap-4 border-b p-4">
          {Array.from({ length: columns }, (_, index) => (
            <Skeleton key={index} className="h-4 flex-1" />
          ))}
        </div>
        {Array.from({ length: rows }, (_, row) => (
          <div key={row} className="flex items-center gap-4 border-b p-4 last:border-b-0">
            <Skeleton className="size-12 shrink-0" />
            {Array.from({ length: columns - 1 }, (_, index) => (
              <Skeleton key={index} className="h-4 flex-1" />
            ))}
          </div>
        ))}
      </div>
    </Loading>
  );
}
