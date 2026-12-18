import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { requireAdmin } from "@/features/auth/guard";
import { ProductForm } from "@/features/catalog/components/product-form";

export const metadata: Metadata = { title: "Add Product | Hatch Haven Admin" };

export default function NewProductPage() {
  return (
    <div className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <h1 className="type-headline-lg">Add Product</h1>
      <Suspense fallback={<Skeleton className="h-96 w-full max-w-3xl" />}>
        <NewProduct />
      </Suspense>
    </div>
  );
}

async function NewProduct() {
  await requireAdmin();

  return <ProductForm />;
}
