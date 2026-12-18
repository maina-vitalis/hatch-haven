import "server-only";
import { cache } from "react";
import { io } from "next/cache";

import { db } from "@/db";
import { requireAdmin } from "@/features/auth/guard";

// Live posts only, newest first. A post with a future date stays hidden
// until that date arrives.
export async function getPublishedPosts() {
  // The current time must be read per request, not frozen at build time.
  await io();

  return db.query.posts.findMany({
    where: { publishedAt: { lte: new Date() } },
    orderBy: { publishedAt: "desc" },
  });
}

export type BlogPost = Awaited<ReturnType<typeof getPublishedPosts>>[number];

export const getPostBySlug = cache(async (slug: string) => {
  await io();

  return db.query.posts.findFirst({
    where: { slug, publishedAt: { lte: new Date() } },
  });
});

// Includes drafts, so only admins may use these.
export async function getAllPosts() {
  await requireAdmin();

  return db.query.posts.findMany({
    orderBy: { createdAt: "desc" },
  });
}

export async function getPostForEdit(id: string) {
  await requireAdmin();

  return db.query.posts.findFirst({ where: { id } });
}
