"use server";

import { refresh } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { products } from "@/db/schema";
import { requireAdmin } from "@/features/auth/guard";
import { createPhotoUpload } from "@/lib/r2";

const publishSchema = z.object({
  productId: z.uuid(),
  isPublished: z.boolean(),
});

export async function setPublished(input: unknown) {
  await requireAdmin();
  const { productId, isPublished } = publishSchema.parse(input);

  await db
    .update(products)
    .set({ isPublished })
    .where(eq(products.id, productId));

  refresh();
}

const photoSchema = z.object({
  type: z.enum(["image/jpeg", "image/png", "image/webp"]),
  size: z
    .number()
    .int()
    .positive()
    .max(5 * 1024 * 1024),
});

export async function requestPhotoUpload(input: unknown) {
  await requireAdmin();

  return createPhotoUpload(photoSchema.parse(input));
}
