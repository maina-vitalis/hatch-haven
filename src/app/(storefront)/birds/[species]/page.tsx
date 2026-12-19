import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { JsonLd } from "@/components/json-ld";
import { SpeciesSkeleton } from "@/features/catalog/components/catalog-skeletons";
import { ProductCard } from "@/features/catalog/components/product-card";
import {
  getCatalogProducts,
  getPublishedSpecies,
} from "@/features/catalog/queries";
import { catalogFilterSchema } from "@/features/catalog/schema";
import {
  speciesFromSlug,
  speciesPages,
} from "@/features/catalog/species-pages";
import { absoluteUrl } from "@/lib/seo";

type Props = { params: Promise<{ species: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { species: slug } = await params;
  const species = speciesFromSlug(slug);

  // No live birds means the page shows "not found", so keep it out of Google.
  if (!species || !(await getPublishedSpecies()).includes(species)) {
    return { title: "Not Found", robots: { index: false } };
  }

  const { title, intro } = speciesPages[species];
  const url = `/birds/${slug}`;

  return {
    title,
    description: intro,
    alternates: { canonical: url },
    openGraph: { title, description: intro, url, images: ["/logo.png"] },
  };
}

export default function SpeciesPage({ params }: Props) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
      <Suspense fallback={<SpeciesSkeleton />}>
        <Species params={params} />
      </Suspense>
    </div>
  );
}

async function Species({ params }: Props) {
  const { species: slug } = await params;
  const species = speciesFromSlug(slug);

  if (!species) notFound();

  const filters = catalogFilterSchema.parse({ category: "bird", species });
  const [products, liveSpecies] = await Promise.all([
    getCatalogProducts(filters),
    getPublishedSpecies(),
  ]);

  // A page with no birds would be thin content, so it does not exist.
  if (products.length === 0) notFound();

  const { heading, intro } = speciesPages[species];
  const others = liveSpecies.filter((value) => value !== species);

  return (
    <div className="flex flex-col gap-6">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
            {
              "@type": "ListItem",
              position: 2,
              name: "Live Birds",
              item: absoluteUrl("/catalog?category=bird"),
            },
            {
              "@type": "ListItem",
              position: 3,
              name: heading,
              item: absoluteUrl(`/birds/${slug}`),
            },
          ],
        }}
      />

      <Link
        href="/catalog?category=bird"
        className="type-label-lg self-start text-muted-foreground hover:text-primary"
      >
        ← All Live Birds
      </Link>

      <div className="flex flex-col gap-2 border-b pb-4">
        <h1 className="type-headline-lg">{heading}</h1>
        <p className="type-body-lg max-w-3xl text-muted-foreground">{intro}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            priority={index < 4}
          />
        ))}
      </div>

      {others.length > 0 && (
        <section className="flex flex-col gap-3 border-t pt-6">
          <h2 className="type-title-md">Browse other birds</h2>
          <ul className="flex flex-wrap gap-2">
            {others.map((value) => (
              <li key={value}>
                <Link
                  href={`/birds/${speciesPages[value].slug}`}
                  className="type-body-md inline-block border px-3 py-1.5 transition-colors hover:border-primary"
                >
                  {speciesPages[value].heading.replace(" for Sale in Kenya", "")}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
