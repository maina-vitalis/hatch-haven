import "server-only";

import { and, eq } from "drizzle-orm";

import { db } from "@/db";
import { birdDetails, hatchingEggBatches, products } from "@/db/schema";
import { deletePhotos } from "@/lib/r2";

import type { ProductInput } from "./product-schema";

export class ProductError extends Error {}

type Existing = { id: string; stockQty: number };

function createSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export async function saveProduct(input: ProductInput, existing?: Existing) {
  const {
    name,
    sku,
    description,
    priceKes,
    stockQty,
    images,
    isPublished,
    isFeatured,
  } = input;
  const values = {
    name,
    sku,
    description,
    priceKes,
    images,
    isPublished,
    isFeatured,
  };

  const removedPhotos = await db.transaction(async (tx) => {
    let productId: string;
    let removed: string[] = [];

    if (existing) {
      const [before] = await tx
        .select({ images: products.images })
        .from(products)
        .where(eq(products.id, existing.id));

      removed = (before?.images ?? []).filter((url) => !images.includes(url));

      const stockChanged = stockQty !== existing.stockQty;

      // Someone may buy this while the form is open. Only change the stock if
      // the admin changed it, and only if it is still what they saw.
      const [updated] = await tx
        .update(products)
        .set(stockChanged ? { ...values, stockQty } : values)
        .where(
          and(
            eq(products.id, existing.id),
            eq(products.category, input.category),
            stockChanged ? eq(products.stockQty, existing.stockQty) : undefined,
          ),
        )
        .returning({ id: products.id });

      if (!updated) {
        throw new ProductError(
          "The stock changed while you were editing. Reload and try again.",
        );
      }

      productId = updated.id;
    } else {
      const [created] = await tx
        .insert(products)
        .values({
          ...values,
          stockQty,
          category: input.category,
          slug: createSlug(`${name} ${sku}`),
        })
        .returning({ id: products.id });

      productId = created.id;
    }

    if (input.category === "bird") {
      const details = {
        species: input.species,
        breed: input.breed,
        sex: input.sex,
        hatchedOn: input.hatchedOn,
        ringNumber: input.ringNumber,
        vaccinationNotes: input.vaccinationNotes,
      };

      await tx
        .insert(birdDetails)
        .values({ productId, ...details })
        .onConflictDoUpdate({ target: birdDetails.productId, set: details });
    }

    if (input.category === "hatching_egg") {
      const batch = {
        species: input.species,
        breed: input.breed,
        collectedAt: new Date(`${input.collectedOn}T00:00:00+03:00`),
        minOrderEggs: input.minOrderEggs,
        incubationPeriodDays: input.incubationPeriodDays,
        fertilityGuaranteeDays: input.fertilityGuaranteeDays,
      };

      await tx
        .insert(hatchingEggBatches)
        .values({ productId, ...batch })
        .onConflictDoUpdate({
          target: hatchingEggBatches.productId,
          set: batch,
        });
    }

    return removed;
  });

  // Only after the save worked, so the product never points at a lost photo.
  await deletePhotos(removedPhotos);
}
