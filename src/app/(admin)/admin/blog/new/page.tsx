import type { Metadata } from "next";
import { Suspense } from "react";

import { Skeleton } from "@/components/ui/skeleton";
import { requireAdmin } from "@/features/auth/guard";
import { PostForm } from "@/features/blog/components/post-form";

export const metadata: Metadata = { title: "New Post | Hatch Haven Admin" };

export default function NewPostPage() {
  return (
    <div className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <h1 className="type-headline-lg">New Post</h1>
      <Suspense fallback={<Skeleton className="h-96 w-full max-w-3xl" />}>
        <NewPost />
      </Suspense>
    </div>
  );
}

async function NewPost() {
  await requireAdmin();

  return <PostForm />;
}
