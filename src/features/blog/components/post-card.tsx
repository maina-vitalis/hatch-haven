import { FadeImage } from "@/components/fade-image";
import Link from "next/link";
import { NewspaperIcon } from "lucide-react";

import { formatDate } from "@/lib/format";

import type { BlogPost } from "../queries";

export function PostCard({ post }: { post: BlogPost }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="flex h-full flex-col gap-4 border bg-card p-4 shadow-sm transition-colors hover:border-primary"
    >
      <div className="relative flex aspect-video items-center justify-center overflow-hidden border bg-muted">
        {post.coverImage ? (
          <FadeImage
            src={post.coverImage}
            alt=""
            fill
            sizes="(min-width: 1280px) 400px, (min-width: 640px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <NewspaperIcon className="size-12 text-muted-foreground" />
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2">
        {post.publishedAt && (
          <time
            dateTime={post.publishedAt.toISOString()}
            className="type-mono-sm text-muted-foreground"
          >
            {formatDate(post.publishedAt)}
          </time>
        )}
        <h2 className="type-title-md">{post.title}</h2>
        <p className="type-body-md line-clamp-3 text-muted-foreground">
          {post.excerpt}
        </p>
      </div>

      <span className="type-label-md border-t pt-2 text-primary">
        Read Post →
      </span>
    </Link>
  );
}
