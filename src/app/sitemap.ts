import type { MetadataRoute } from "next";

import { getPublishedPosts } from "@/features/blog/queries";
import {
  getPublishedSpecies,
  getSitemapProducts,
} from "@/features/catalog/queries";
import { speciesPages } from "@/features/catalog/species-pages";
import { absoluteUrl } from "@/lib/seo";

// Built on each request, so new products and posts show up straight away.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [products, posts, species] = await Promise.all([
    getSitemapProducts(),
    getPublishedPosts(),
    getPublishedSpecies(),
  ]);

  return [
    { url: absoluteUrl("/"), changeFrequency: "daily", priority: 1 },
    ...["bird", "hatching_egg", "supply"].map((category) => ({
      url: absoluteUrl(`/catalog?category=${category}`),
      changeFrequency: "daily" as const,
      priority: 0.9,
    })),
    ...species.map((value) => ({
      url: absoluteUrl(`/birds/${speciesPages[value].slug}`),
      changeFrequency: "daily" as const,
      priority: 0.85,
    })),
    { url: absoluteUrl("/blog"), changeFrequency: "weekly", priority: 0.6 },
    { url: absoluteUrl("/privacy"), changeFrequency: "yearly", priority: 0.2 },
    { url: absoluteUrl("/terms"), changeFrequency: "yearly", priority: 0.2 },
    ...products.map((product) => ({
      url: absoluteUrl(`/catalog/${product.slug}`),
      lastModified: product.updatedAt,
      images: product.images.slice(0, 1).map(absoluteUrl),
      priority: 0.8,
    })),
    ...posts.map((post) => ({
      url: absoluteUrl(`/blog/${post.slug}`),
      lastModified: post.updatedAt,
      priority: 0.5,
    })),
  ];
}
