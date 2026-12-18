import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { z } from "zod";

import { Skeleton } from "@/components/ui/skeleton";
import { ProductForm } from "@/features/catalog/components/product-form";
import { getProductForEdit } from "@/features/catalog/queries";

export const metadata: Metadata = { title: "Edit Product | Hatch Haven Admin" };

type Props = { params: Promise<{ productId: string }> };

export default function EditProductPage({ params }: Props) {
  return (
    <div className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <h1 className="type-headline-lg">Edit Product</h1>
      <Suspense fallback={<Skeleton className="h-96 w-full max-w-3xl" />}>
        <EditProduct params={params} />
      </Suspense>
    </div>
  );
}

async function EditProduct({ params }: Props) {
  const id = z.uuid().safeParse((await params).productId);
  const product = id.success ? await getProductForEdit(id.data) : undefined;

  if (!product) notFound();

  // The key gives a fresh form whenever the saved product has changed.
  return (
    <ProductForm key={product.updatedAt.toISOString()} product={product} />
  );
}
