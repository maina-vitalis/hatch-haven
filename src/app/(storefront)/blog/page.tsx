import type { Metadata } from "next";
import { Suspense } from "react";

import { PostGridSkeleton } from "@/features/blog/components/blog-skeletons";
import { PostCard } from "@/features/blog/components/post-card";
import { getPublishedPosts } from "@/features/blog/queries";

export const metadata: Metadata = {
  title: "Blog",
  alternates: { canonical: "/blog" },
  description:
    "Notes from the farm: breeding, hatching and caring for your birds.",
};

export default function BlogPage() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 lg:px-8">
      <div className="flex flex-col gap-1 border-b pb-4">
        <h1 className="type-headline-lg">From the Farm</h1>
        <p className="type-body-md text-muted-foreground">
          Breeding notes, hatching tips and care guides.
        </p>
      </div>
      <Suspense fallback={<PostGridSkeleton />}>
        <Posts />
      </Suspense>
    </div>
  );
}

async function Posts() {
  const posts = await getPublishedPosts();

  if (posts.length === 0) {
    return (
      <p className="type-body-lg mt-6 text-muted-foreground">
        No posts yet. Check back soon.
      </p>
    );
  }

  return (
    <div className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}
