"use server";

import { refresh } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { products } from "@/db/schema";
import { requireAdmin } from "@/features/auth/guard";
import { createPhotoUpload } from "@/lib/r2";
import { productSchema } from "./product-schema";
import { ProductError, saveProduct } from "./save-product";
import { sanitizeRichText } from "@/lib/sanitize-rich-text";

const publishSchema = z.object({
  productId: z.uuid(),
  isPublished: z.boolean(),
});

const existingSchema = z
  .object({ id: z.uuid(), stockQty: z.number().int() })
  .optional();

const photoSchema = z.object({
  type: z.enum(["image/jpeg", "image/png", "image/webp"]),
  size: z
    .number()
    .int()
    .positive()
    .max(5 * 1024 * 1024),
});

function isOurPhoto(url: string) {
  return (
    url.startsWith("/assets/") ||
    url.startsWith(`${process.env.R2_PUBLIC_URL}/products/`)
  );
}

export async function setPublished(input: unknown) {
  await requireAdmin();
  const { productId, isPublished } = publishSchema.parse(input);

  await db
    .update(products)
    .set({ isPublished })
    .where(eq(products.id, productId));

  refresh();
}

export async function requestPhotoUpload(input: unknown) {
  await requireAdmin();

  return createPhotoUpload(photoSchema.parse(input));
}

export async function submitProduct(
  input: unknown,
  existing?: unknown,
): Promise<{ error?: string }> {
  await requireAdmin();
  const product = productSchema.safeParse(input);
  const current = existingSchema.safeParse(existing);

  if (
    !product.success ||
    !current.success ||
    !product.data.images.every(isOurPhoto)
  ) {
    return { error: "Please check the form and try again." };
  }

  try {
    await saveProduct(
      {
        ...product.data,
        description: sanitizeRichText(product.data.description),
      },
      current.data,
    );
  } catch (error) {
    if (error instanceof ProductError) return { error: error.message };

    const cause = error instanceof Error ? error.cause : undefined;
    if (cause && typeof cause === "object" && "code" in cause) {
      // 23505 is the Postgres code for a duplicate value.
      if (cause.code === "23505") {
        return { error: "That SKU or ring number is already in use." };
      }
    }

    console.error("submitProduct failed", error);
    return { error: "We could not save this product. Please try again." };
  }

  refresh();
  return {};
}
