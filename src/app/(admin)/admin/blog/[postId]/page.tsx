import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { z } from "zod";

import { Skeleton } from "@/components/ui/skeleton";
import { PostForm } from "@/features/blog/components/post-form";
import { getPostForEdit } from "@/features/blog/queries";

export const metadata: Metadata = { title: "Edit Post | Hatch Haven Admin" };

type Props = { params: Promise<{ postId: string }> };

export default function EditPostPage({ params }: Props) {
  return (
    <div className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <h1 className="type-headline-lg">Edit Post</h1>
      <Suspense fallback={<Skeleton className="h-96 w-full max-w-3xl" />}>
        <EditPost params={params} />
      </Suspense>
    </div>
  );
}

async function EditPost({ params }: Props) {
  const id = z.uuid().safeParse((await params).postId);
  const post = id.success ? await getPostForEdit(id.data) : undefined;

  if (!post) notFound();

  // The key gives a fresh form whenever the saved post has changed.
  return <PostForm key={post.updatedAt.toISOString()} post={post} />;
}
