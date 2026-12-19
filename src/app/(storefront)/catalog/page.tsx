import type { Metadata } from "next";
import { Suspense } from "react";

import { CatalogSkeleton } from "@/features/catalog/components/catalog-skeletons";
import {
  ActiveFilters,
  CatalogFilters,
  CatalogSearch,
} from "@/features/catalog/components/catalog-filters";
import { CatalogPagination } from "@/features/catalog/components/catalog-pagination";
import { ProductCard } from "@/features/catalog/components/product-card";
import { getCatalogPage } from "@/features/catalog/queries";
import { catalogFilterSchema } from "@/features/catalog/schema";
import { speciesPages } from "@/features/catalog/species-pages";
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
  const { category, species } = catalogFilterSchema.parse(await searchParams);
  const { title, intro } = headings[category];
  // A species filter is the same page as that species' landing page.
  const canonical =
    category === "bird" && species
      ? `/birds/${speciesPages[species].slug}`
      : `/catalog?category=${category}`;

  return {
    title,
    description: intro,
    // Filtered and sorted views all count as the one category page.
    alternates: { canonical },
    openGraph: {
      title,
      description: intro,
      url: canonical,
      images: ["/logo.png"],
    },
  };
}

export default function CatalogPage({ searchParams }: Props) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
      <Suspense fallback={<CatalogSkeleton />}>
        <Catalog searchParams={searchParams} />
      </Suspense>
    </div>
  );
}

async function Catalog({ searchParams }: Props) {
  const filters = catalogFilterSchema.parse(await searchParams);
  const { products, total, page, totalPages } = await getCatalogPage(filters);
  const heading = headings[filters.category];

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col gap-2 border-b pb-4">
        <h1 className="type-headline-lg">{heading.title}</h1>
        <p className="type-body-lg max-w-3xl text-muted-foreground">
          {heading.intro}
        </p>
      </div>

      <div className="flex flex-col items-start gap-8 lg:flex-row xl:gap-6">
        <CatalogFilters filters={filters} />
        <div className="flex w-full flex-1 flex-col gap-6">
          <CatalogSearch filters={filters} />
          <ActiveFilters
            filters={filters}
            count={total}
            page={page}
            totalPages={totalPages}
          />
          {products.length > 0 ? (
            <div className="grid grid-cols-2 gap-3 sm:gap-6 xl:grid-cols-4 xl:gap-4">
              {products.map((product, index) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  priority={index < 4}
                />
              ))}
            </div>
          ) : (
            <p className="type-body-lg text-muted-foreground">
              Nothing here right now. Try another filter.
            </p>
          )}
          <CatalogPagination
            filters={filters}
            page={page}
            totalPages={totalPages}
          />
        </div>
      </div>
    </div>
  );
}
