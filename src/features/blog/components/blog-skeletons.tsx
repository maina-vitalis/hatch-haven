import { Loading } from "@/components/loading";
import { Skeleton } from "@/components/ui/skeleton";

// Same box as PostCard.
export function PostGridSkeleton({ count = 6 }) {
  return (
    <Loading
      label="Loading posts"
      className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
    >
      {Array.from({ length: count }, (_, index) => (
        <div key={index} className="flex h-full flex-col gap-4 border bg-card p-4 shadow-sm">
          <Skeleton className="aspect-video w-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-6 w-5/6" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
          <Skeleton className="mt-auto h-5 w-24" />
        </div>
      ))}
    </Loading>
  );
}
