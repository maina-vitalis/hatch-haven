import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { AdminProductsTable } from "@/features/catalog/components/admin-products-table";
import { getAllProducts } from "@/features/catalog/queries";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export const metadata: Metadata = { title: "Products | Hatch Haven Admin" };

export default function AdminProductsPage() {
  return (
    <div className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="type-headline-lg">Products</h1>
        <Button
          className="h-11"
          nativeButton={false}
          render={<Link href="/admin/products/new" />}
        >
          Add Product
        </Button>
      </div>{" "}
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Products />
      </Suspense>
    </div>
  );
}

async function Products() {
  return <AdminProductsTable products={await getAllProducts()} />;
}
