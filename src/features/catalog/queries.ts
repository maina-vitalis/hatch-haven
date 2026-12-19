import "server-only";
import { db } from "@/db";
import { CatalogFilters } from "./schema";
import { cache } from "react";
import { requireAdmin } from "../auth/guard";

// The id breaks ties so products never jump between pages.
const sortOrders = {
  newest: { createdAt: "desc", id: "asc" },
  price_asc: { priceKes: "asc", id: "asc" },
  price_desc: { priceKes: "desc", id: "asc" },
} as const;

export const PAGE_SIZE = 12;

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

function catalogWhere(filters: CatalogFilters) {
  const { category, minPrice, maxPrice, q } = filters;

  return {
    isPublished: true,
    category,
    ...birdFilter(filters),
    ...priceFilter(minPrice, maxPrice),
    ...searchFilter(q),
  };
}

export function getCatalogProducts(
  filters: CatalogFilters,
  paging?: { limit: number; offset: number },
) {
  return db.query.products.findMany({
    where: catalogWhere(filters),
    with: {
      birdDetails: true,
      hatchingEggBatch: true,
    },
    orderBy: sortOrders[filters.sort],
    ...paging,
  });
}

// One page of results plus the totals the pager needs. The page is clamped, so
// ?page=99 shows the last page instead of an empty one.
export async function getCatalogPage(filters: CatalogFilters) {
  const matches = await db.query.products.findMany({
    where: catalogWhere(filters),
    columns: { id: true },
  });

  const total = matches.length;
  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(filters.page, totalPages);
  const products = await getCatalogProducts(filters, {
    limit: PAGE_SIZE,
    offset: (page - 1) * PAGE_SIZE,
  });

  return { products, total, page, totalPages };
}

// Species that have at least one live bird, for the /birds pages, the footer
// links and the sitemap.
export async function getPublishedSpecies() {
  const rows = await db.query.products.findMany({
    where: { isPublished: true, category: "bird" },
    columns: { id: true },
    with: { birdDetails: { columns: { species: true } } },
  });

  return [
    ...new Set(rows.flatMap((row) => row.birdDetails?.species ?? [])),
  ];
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

export const FEATURED_LIMIT = 6;

// The birds the admin ticked "Feature on the home page" for. Until any are
// ticked, the home page shows the three newest birds so it is never empty.
export async function getFeaturedBirds() {
  const inStock = {
    isPublished: true,
    category: "bird",
    stockQty: { gt: 0 },
  } as const;

  const featured = await db.query.products.findMany({
    where: { ...inStock, isFeatured: true },
    with: { birdDetails: true, hatchingEggBatch: true },
    orderBy: { createdAt: "desc" },
    limit: FEATURED_LIMIT,
  });

  if (featured.length > 0) return featured;

  return db.query.products.findMany({
    where: inStock,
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
