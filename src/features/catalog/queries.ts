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

export function getCatalogProducts({
  category,
  species,
  sort,
}: CatalogFilters) {
  return db.query.products.findMany({
    where: {
      isPublished: true,
      category,
      ...(category === "bird" && species && { birdDetails: { species } }),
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
