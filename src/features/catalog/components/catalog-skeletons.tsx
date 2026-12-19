import { Loading } from "@/components/loading";
import { Skeleton } from "@/components/ui/skeleton";

// Same box as ProductCard, so the page does not jump when the cards arrive.
export function ProductCardSkeleton() {
  return (
    <div className="flex h-full flex-col justify-between gap-3 border bg-card p-2 shadow-sm sm:gap-4 sm:p-4">
      <div className="flex flex-col gap-2">
        <Skeleton className="aspect-square w-full" />
        <div className="flex flex-col gap-1 pt-1 sm:flex-row sm:justify-between sm:gap-2">
          <Skeleton className="h-5 w-20" />
          <Skeleton className="h-4 w-24" />
        </div>
        <Skeleton className="h-6 w-3/4" />
      </div>
      <div className="flex items-center justify-between border-t pt-2">
        <Skeleton className="h-5 w-24" />
        <Skeleton className="hidden h-4 w-24 sm:block" />
      </div>
    </div>
  );
}

function CardGrid({ count, className }: { count: number; className: string }) {
  return (
    <div className={className}>
      {Array.from({ length: count }, (_, index) => (
        <ProductCardSkeleton key={index} />
      ))}
    </div>
  );
}

function PageHeading() {
  return (
    <div className="flex flex-col gap-3 border-b pb-4">
      <Skeleton className="h-9 w-72 max-w-full" />
      <Skeleton className="h-5 w-full max-w-3xl" />
      <Skeleton className="h-5 w-2/3 max-w-xl" />
    </div>
  );
}

function FilterGroupSkeleton({ chips }: { chips: number }) {
  return (
    <div className="flex flex-col gap-2">
      <Skeleton className="h-5 w-20" />
      <div className="flex flex-col gap-2">
        {Array.from({ length: chips }, (_, index) => (
          <Skeleton key={index} className="h-9 w-full" />
        ))}
      </div>
    </div>
  );
}

export function CatalogSkeleton() {
  return (
    <Loading label="Loading birds" className="flex flex-col gap-6">
      <PageHeading />
      <div className="flex flex-col items-start gap-8 lg:flex-row xl:gap-6">
        {/* Phones get one "Filters" bar, desktops the whole sidebar. */}
        <Skeleton className="h-14 w-full lg:hidden" />
        <div className="hidden w-64 shrink-0 flex-col gap-6 border bg-card p-6 shadow-sm lg:flex xl:w-56 xl:p-4">
          <FilterGroupSkeleton chips={5} />
          <FilterGroupSkeleton chips={4} />
          <FilterGroupSkeleton chips={3} />
        </div>
        <div className="flex w-full flex-1 flex-col gap-6">
          <div className="flex gap-2">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 w-24" />
          </div>
          <Skeleton className="h-14 w-full" />
          <CardGrid
            count={8}
            className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-4 xl:gap-4"
          />
        </div>
      </div>
    </Loading>
  );
}

export function SpeciesSkeleton() {
  return (
    <Loading label="Loading birds" className="flex flex-col gap-6">
      <Skeleton className="h-5 w-28" />
      <PageHeading />
      <CardGrid
        count={8}
        className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4"
      />
    </Loading>
  );
}

export function FeaturedBirdsSkeleton() {
  return (
    <Loading label="Loading birds">
      <CardGrid
        count={3}
        className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 [&>:nth-child(3)]:hidden lg:[&>:nth-child(3)]:flex"
      />
    </Loading>
  );
}

export function ProductDetailSkeleton() {
  return (
    <Loading label="Loading bird" className="flex flex-col gap-6">
      <Skeleton className="h-5 w-36" />
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="flex flex-col gap-3">
          <Skeleton className="aspect-square w-full" />
          <div className="grid grid-cols-6 gap-2">
            {Array.from({ length: 4 }, (_, index) => (
              <Skeleton key={index} className="aspect-square w-full" />
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <div className="flex gap-2">
            <Skeleton className="h-7 w-24" />
            <Skeleton className="h-7 w-28" />
          </div>
          <div className="flex flex-col gap-3">
            <Skeleton className="h-9 w-3/4" />
            <Skeleton className="h-8 w-40" />
          </div>
          <div className="flex flex-col gap-2">
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-full" />
            <Skeleton className="h-5 w-5/6" />
            <Skeleton className="h-5 w-2/3" />
          </div>
          <div className="flex flex-col border">
            {Array.from({ length: 5 }, (_, index) => (
              <div key={index} className="flex justify-between gap-4 border-b p-3 last:border-b-0">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-32" />
              </div>
            ))}
          </div>
          <Skeleton className="h-12 w-full" />
        </div>
      </div>
    </Loading>
  );
}
