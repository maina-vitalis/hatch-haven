"use client";

import Image from "next/image";
import Link from "next/link";
import { createColumnHelper } from "@tanstack/react-table";
import { NewspaperIcon } from "lucide-react";

import { DataTable, dataTableFeatures } from "@/components/data-table";
import { Button } from "@/components/ui/button";
import { formatDate } from "@/lib/format";
import { cn } from "@/lib/utils";

import type { getAllPosts } from "../queries";

type Post = Awaited<ReturnType<typeof getAllPosts>>[number];

const helper = createColumnHelper<typeof dataTableFeatures, Post>();

function getStatus({ publishedAt }: Post) {
  if (!publishedAt) return "Draft";
  return publishedAt > new Date() ? "Scheduled" : "Published";
}

const columns = helper.columns([
  helper.accessor("title", {
    header: "Post",
    cell: ({ row: { original: post } }) => (
      <div className="flex items-center gap-3">
        <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden border bg-muted">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt=""
              fill
              sizes="48px"
              className="object-cover"
            />
          ) : (
            <NewspaperIcon className="size-5 text-muted-foreground" />
          )}
        </div>
        <p className="type-title-md">{post.title}</p>
      </div>
    ),
  }),

  helper.accessor(getStatus, {
    id: "status",
    header: "Status",
    cell: ({ getValue }) => (
      <span
        className={cn(
          "type-label-md px-2 py-1",
          getValue() === "Published"
            ? "bg-success-muted text-success-muted-foreground"
            : "bg-muted text-muted-foreground",
        )}
      >
        {getValue()}
      </span>
    ),
  }),

  helper.accessor("publishedAt", {
    header: "Published",
    cell: ({ getValue }) => {
      const date = getValue();
      return (
        <span className="type-mono-sm">{date ? formatDate(date) : "—"}</span>
      );
    },
  }),

  helper.display({
    id: "actions",
    header: "Action",
    cell: ({ row: { original: post } }) => (
      <Button
        variant="outline"
        nativeButton={false}
        render={
          <Link
            href={`/admin/blog/${post.id}`}
            aria-label={`Edit ${post.title}`}
          />
        }
      >
        Edit
      </Button>
    ),
  }),
]);

export function AdminPostsTable({ posts }: { posts: Post[] }) {
  return (
    <DataTable
      columns={columns}
      data={posts}
      getRowId={(post) => post.id}
      searchLabel="Search posts"
    />
  );
}
