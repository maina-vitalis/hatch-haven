import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { AdminProductsTable } from "@/features/catalog/components/admin-products-table";
import { getAllProducts } from "@/features/catalog/queries";

export const metadata: Metadata = { title: "Products | Hatch Haven Admin" };

export default function AdminProductsPage() {
  return (
    <div className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <h1 className="type-headline-lg">Products</h1>
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Products />
      </Suspense>
    </div>
  );
}

async function Products() {
  return <AdminProductsTable products={await getAllProducts()} />;
}
