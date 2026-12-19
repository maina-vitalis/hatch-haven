import { Loading } from "@/components/loading";
import { Skeleton } from "@/components/ui/skeleton";
import { OrdersSkeleton } from "@/features/orders/components/order-skeletons";

function FormCardSkeleton({ fields }: { fields: number }) {
  return (
    <div className="flex flex-col gap-4 border bg-card p-6">
      <Skeleton className="h-7 w-28" />
      {Array.from({ length: fields }, (_, index) => (
        <div key={index} className="flex flex-col gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="h-10 w-full" />
        </div>
      ))}
      <Skeleton className="h-10 w-32" />
    </div>
  );
}

export function AccountSkeleton() {
  return (
    <Loading label="Loading your account" className="flex flex-col gap-8">
      <FormCardSkeleton fields={2} />
      <FormCardSkeleton fields={3} />
      <div className="flex flex-col gap-4">
        <Skeleton className="h-7 w-40" />
        <OrdersSkeleton count={1} />
      </div>
    </Loading>
  );
}
