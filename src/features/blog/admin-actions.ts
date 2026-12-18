"use server";

import { refresh } from "next/cache";
import { eq } from "drizzle-orm";
import { z } from "zod";

import { db } from "@/db";
import { posts } from "@/db/schema";
import { requireAdmin } from "@/features/auth/guard";
import { deletePhotos } from "@/lib/r2";
import { sanitizeRichText } from "@/lib/sanitize-rich-text";

import { postSchema } from "./post-schema";

function createSlug(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

// Two posts can have the same title, so add a short code if the slug is taken.
async function uniqueSlug(title: string) {
  const slug = createSlug(title) || "post";
  const taken = await db.query.posts.findFirst({ where: { slug } });

  return taken ? `${slug}-${crypto.randomUUID().slice(0, 6)}` : slug;
}

function isOurPhoto(url: string) {
  return url.startsWith(`${process.env.R2_PUBLIC_URL}/products/`);
}

export async function submitPost(
  input: unknown,
  postId?: unknown,
): Promise<{ error?: string }> {
  await requireAdmin();
  const post = postSchema.safeParse(input);
  const id = z.uuid().optional().safeParse(postId);

  if (
    !post.success ||
    !id.success ||
    (post.data.coverImage && !isOurPhoto(post.data.coverImage))
  ) {
    return { error: "Please check the form and try again." };
  }

  const { isPublished, ...fields } = post.data;
  const values = { ...fields, content: sanitizeRichText(fields.content) };

  if (id.data) {
    const existing = await db.query.posts.findFirst({
      where: { id: id.data },
    });
    if (!existing) return { error: "This post no longer exists." };

    await db
      .update(posts)
      .set({
        ...values,
        // Keep the first publish date, so the post does not jump to the top.
        publishedAt: isPublished ? (existing.publishedAt ?? new Date()) : null,
      })
      .where(eq(posts.id, id.data));

    if (existing.coverImage && existing.coverImage !== values.coverImage) {
      await deletePhotos([existing.coverImage]);
    }
  } else {
    await db.insert(posts).values({
      ...values,
      slug: await uniqueSlug(values.title),
      publishedAt: isPublished ? new Date() : null,
    });
  }

  refresh();
  return {};
}
