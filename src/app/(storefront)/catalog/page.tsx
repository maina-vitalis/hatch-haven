import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { CatalogFilters } from "@/features/catalog/components/catalog-filters";
import { ProductCard } from "@/features/catalog/components/product-card";
import { getCatalogProducts } from "@/features/catalog/queries";
import { catalogFilterSchema } from "@/features/catalog/schema";

export const metadata: Metadata = { title: "Catalog | Hatch Haven" };

const titles = {
  bird: "Live Birds",
  hatching_egg: "Fertile Hatching Eggs",
  supply: "Coop & Feed Supplies",
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default function CatalogPage({ searchParams }: Props) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Catalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Catalog({ searchParams }: Props) {
  const filters = catalogFilterSchema.parse(await searchParams);
  const products = await getCatalogProducts(filters);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-1 border-b pb-4">
        <h1 className="type-headline-lg">{titles[filters.category]}</h1>
        <p className="type-mono-sm text-muted-foreground">
          {products.length} {products.length === 1 ? "listing" : "listings"}
        </p>
      </div>

      <div className="flex flex-col items-start gap-8 lg:flex-row">
        <CatalogFilters filters={filters} />
        {products.length > 0 ? (
          <div className="grid w-full flex-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="type-body-lg text-muted-foreground">
            Nothing here right now. Try another filter.
          </p>
        )}
      </div>
    </div>
  );
}
