import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { ProductDetail } from "@/features/catalog/components/product-detail";
import { getProductBySlug } from "@/features/catalog/queries";
import { toSummary } from "@/lib/rich-text";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  return {
    title: `${product?.name ?? "Not Found"} | Hatch Haven`,
    description: product && toSummary(product.description),
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Product params={params} />
      </Suspense>
    </div>
  );
}

async function Product({ params }: Props) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) notFound();

  return (
    <div className="flex flex-col gap-6">
      <Link
        href={`/catalog?category=${product.category}`}
        className="type-label-lg self-start text-muted-foreground hover:text-primary"
      >
        ← Back to Catalog
      </Link>
      <ProductDetail product={product} />
    </div>
  );
}
