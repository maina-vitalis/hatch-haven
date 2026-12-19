import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ProductDetailSkeleton } from "@/features/catalog/components/catalog-skeletons";
import { ProductDetail } from "@/features/catalog/components/product-detail";
import { getProductBySlug } from "@/features/catalog/queries";
import { JsonLd } from "@/components/json-ld";
import { categoryLabels } from "@/features/catalog/labels";
import { toSummary } from "@/lib/rich-text";
import { absoluteUrl, siteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);

  if (!product) return { title: "Not Found", robots: { index: false } };

  const description = toSummary(product.description);
  const url = `/catalog/${product.slug}`;
  // What people actually type into Google.
  const title = `${product.name} for Sale in Kenya`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      // A page's openGraph replaces the site-wide one, so fall back to the logo.
      images: product.images.slice(0, 1).concat("/logo.png").slice(0, 1),
    },
  };
}

export default function ProductPage({ params }: Props) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
      <Suspense fallback={<ProductDetailSkeleton />}>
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
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Product",
          name: product.name,
          description: toSummary(product.description, 500),
          image: product.images.map(absoluteUrl),
          sku: product.sku,
          category: categoryLabels[product.category],
          brand: { "@type": "Brand", name: site.name },
          offers: {
            "@type": "Offer",
            url: absoluteUrl(`/catalog/${product.slug}`),
            priceCurrency: "KES",
            price: product.priceKes,
            availability:
              product.stockQty > 0
                ? "https://schema.org/InStock"
                : "https://schema.org/OutOfStock",
            seller: { "@id": `${siteUrl}/#business` },
          },
        }}
      />
    </div>
  );
}
