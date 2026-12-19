import "server-only";
import { db } from "@/db";
import { CatalogFilters } from "./schema";
import { cache } from "react";
import { requireAdmin } from "../auth/guard";

const sortOrders = {
  newest: { createdAt: "desc" },
  price_asc: { priceKes: "asc" },
  price_desc: { priceKes: "desc" },
} as const;

// This Drizzle version throws on undefined filter values, so only add the
// limits that are set.
function priceFilter(minPrice?: number, maxPrice?: number) {
  if (!minPrice && !maxPrice) return {};

  return {
    priceKes: {
      ...(minPrice && { gte: minPrice }),
      ...(maxPrice && { lte: maxPrice }),
    },
  };
}

// Species and sex only apply to birds. Same rule: no undefined values.
function birdFilter({ category, species, sex }: CatalogFilters) {
  if (category !== "bird" || (!species && !sex)) return {};

  return {
    birdDetails: {
      ...(species && { species }),
      ...(sex && { sex }),
    },
  };
}

// Matches the name, description or (for birds) breed. % and _ are wildcards in
// LIKE, so escape them to search for the characters themselves.
function searchFilter(q?: string) {
  if (!q) return {};

  const pattern = `%${q.replace(/[\\%_]/g, "\\$&")}%`;

  return {
    OR: [
      { name: { ilike: pattern } },
      { description: { ilike: pattern } },
      { birdDetails: { breed: { ilike: pattern } } },
    ],
  };
}

export function getCatalogProducts(filters: CatalogFilters) {
  const { category, sort, minPrice, maxPrice, q } = filters;

  return db.query.products.findMany({
    where: {
      isPublished: true,
      category,
      ...birdFilter(filters),
      ...priceFilter(minPrice, maxPrice),
      ...searchFilter(q),
    },
    with: {
      birdDetails: true,
      hatchingEggBatch: true,
    },
    orderBy: sortOrders[sort],
  });
}

export type CatalogProduct = Awaited<
  ReturnType<typeof getCatalogProducts>
>[number];

//get product by the slug
export const getProductBySlug = cache((slug: string) =>
  db.query.products.findFirst({
    where: { slug, isPublished: true },
    with: { birdDetails: true, hatchingEggBatch: true },
  }),
);

//Get featured birds
export function getFeaturedBirds() {
  return db.query.products.findMany({
    where: { isPublished: true, category: "bird", stockQty: { gt: 0 } },
    with: { birdDetails: true, hatchingEggBatch: true },
    orderBy: { createdAt: "desc" },
    limit: 3,
  });
}

// Every live product, for the sitemap and llms.txt.
export function getSitemapProducts() {
  return db.query.products.findMany({
    where: { isPublished: true },
    columns: {
      slug: true,
      name: true,
      category: true,
      description: true,
      priceKes: true,
      stockQty: true,
      images: true,
      updatedAt: true,
    },
    orderBy: { createdAt: "desc" },
  });
}

// The newest egg batches in stock, for the home page.
export function getLatestEggBatches() {
  return db.query.products.findMany({
    where: { isPublished: true, category: "hatching_egg", stockQty: { gt: 0 } },
    with: { hatchingEggBatch: true },
    orderBy: { createdAt: "desc" },
    limit: 2,
  });
}

// Includes hidden and sold out products, so only admins may use it.
export async function getAllProducts() {
  await requireAdmin();

  return db.query.products.findMany({
    with: { birdDetails: true, hatchingEggBatch: true },
    orderBy: { createdAt: "desc" },
  });
}

export async function getProductForEdit(id: string) {
  await requireAdmin();

  return db.query.products.findFirst({
    where: { id },
    with: { birdDetails: true, hatchingEggBatch: true },
  });
}
