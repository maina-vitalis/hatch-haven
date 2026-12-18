import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { AdminPostsTable } from "@/features/blog/components/admin-posts-table";
import { getAllPosts } from "@/features/blog/queries";

export const metadata: Metadata = { title: "Blog | Hatch Haven Admin" };

export default function AdminBlogPage() {
  return (
    <div className="flex w-full flex-col gap-6 p-4 sm:p-6 lg:p-8">
      <div className="flex items-center justify-between gap-4">
        <h1 className="type-headline-lg">Blog</h1>
        <Button
          className="h-11"
          nativeButton={false}
          render={<Link href="/admin/blog/new" />}
        >
          New Post
        </Button>
      </div>
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Posts />
      </Suspense>
    </div>
  );
}

async function Posts() {
  return <AdminPostsTable posts={await getAllPosts()} />;
}
