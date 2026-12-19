import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import {
  ActiveFilters,
  CatalogFilters,
  CatalogSearch,
} from "@/features/catalog/components/catalog-filters";
import { ProductCard } from "@/features/catalog/components/product-card";
import { getCatalogProducts } from "@/features/catalog/queries";
import { catalogFilterSchema } from "@/features/catalog/schema";
import { site } from "@/lib/site";


const headings = {
  bird: {
    title: "Live Birds Catalog",
    intro: `Individually ringed, vet-inspected birds raised on our farm in ${site.town}. Open any bird to see its full details and health records before checkout.`,
  },
  hatching_egg: {
    title: "Fertile Hatching Egg Clutches",
    intro: `Collected at our farm in ${site.town}, candled before dispatch, and packed in foam-padded egg boxes for delivery across Kenya.`,
  },
  supply: {
    title: "Coop, Feed & Aviary Supplies",
    intro: `The same grain blends, drinkers, nest bowls and transport crates we use every day on the farm in ${site.town}.`,
  },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export async function generateMetadata({
  searchParams,
}: Props): Promise<Metadata> {
  const { category } = catalogFilterSchema.parse(await searchParams);
  const { title, intro } = headings[category];

  return {
    title,
    description: intro,
    // Filtered and sorted views all count as the one category page.
    alternates: { canonical: `/catalog?category=${category}` },
    openGraph: {
      title,
      description: intro,
      url: `/catalog?category=${category}`,
      images: ["/logo.png"],
    },
  };
}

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
  const heading = headings[filters.category];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 border-b pb-4">
        <h1 className="type-headline-lg">{heading.title}</h1>
        <p className="type-body-lg max-w-3xl text-muted-foreground">
          {heading.intro}
        </p>
      </div>

      <div className="flex flex-col items-start gap-8 lg:flex-row">
        <CatalogFilters filters={filters} />
        <div className="flex w-full flex-1 flex-col gap-6">
          <CatalogSearch filters={filters} />
          <ActiveFilters filters={filters} count={products.length} />
          {products.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-3">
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
    </div>
  );
}
