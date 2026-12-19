import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";

import { JsonLd } from "@/components/json-ld";
import { FeaturedBirdsSkeleton } from "@/features/catalog/components/catalog-skeletons";
import { EggClutchesSkeleton } from "@/features/home/components/egg-clutches-skeleton";
import { businessJsonLd, websiteJsonLd } from "@/lib/seo";
import { FeaturedBirds } from "@/features/catalog/components/featured-birds";
import { EggClutches } from "@/features/home/components/egg-clutches";
import { CategoryTiles } from "@/features/home/components/category-tiles";
import { Hero } from "@/features/home/components/hero";
import { TrustStrip } from "@/features/home/components/trust-strip";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <JsonLd data={businessJsonLd} />
      <JsonLd data={websiteJsonLd} />
      <Hero />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-12 lg:px-8">
        <section className="flex flex-col gap-6">
          <h2 className="type-headline-lg">Shop by Category</h2>
          <CategoryTiles />
        </section>

        <section className="flex flex-col gap-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="type-headline-lg">Available Birds</h2>
            <Link
              href="/catalog?category=bird"
              className="type-label-lg text-primary hover:underline"
            >
              View All
            </Link>
          </div>
          <Suspense fallback={<FeaturedBirdsSkeleton />}>
            <FeaturedBirds />
          </Suspense>
        </section>

        <Suspense fallback={<EggClutchesSkeleton />}>
          <EggClutches />
        </Suspense>

        <section className="flex flex-col gap-6">
          <h2 className="type-headline-lg">Why Hatch Haven</h2>
          <TrustStrip />
        </section>
      </div>
    </>
  );
}
