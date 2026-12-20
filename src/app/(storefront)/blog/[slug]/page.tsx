import type { Metadata } from "next";
import { Suspense } from "react";
import { FadeImage } from "@/components/fade-image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Skeleton } from "@/components/ui/skeleton";
import { getPostBySlug } from "@/features/blog/queries";
import { formatDate } from "@/lib/format";
import { JsonLd } from "@/components/json-ld";
import { sanitizeRichText } from "@/lib/sanitize-rich-text";
import { absoluteUrl, siteUrl } from "@/lib/seo";
import { site } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) return { title: "Not Found", robots: { index: false } };

  return {
    title: `${post.title}`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `/blog/${post.slug}`,
      siteName: site.name,
      locale: "en_KE",
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt?.toISOString(),
      images: post.coverImage ? [post.coverImage] : undefined,
    },
  };
}

export default function PostPage({ params }: Props) {
  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-8 lg:px-8">
      <Suspense fallback={<Skeleton className="h-96 w-full" />}>
        <Post params={params} />
      </Suspense>
    </div>
  );
}

async function Post({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) notFound();

  return (
    <article className="flex flex-col gap-6">
      <Link
        href="/blog"
        className="type-label-lg self-start text-muted-foreground hover:text-primary"
      >
        ← Back to Blog
      </Link>

      <header className="flex flex-col gap-2 border-b pb-6">
        {post.publishedAt && (
          <time
            dateTime={post.publishedAt.toISOString()}
            className="type-mono-sm text-muted-foreground"
          >
            {formatDate(post.publishedAt)}
          </time>
        )}
        <h1 className="type-headline-lg">{post.title}</h1>
        <p className="type-body-lg text-muted-foreground">{post.excerpt}</p>
      </header>

      {post.coverImage && (
        <div className="relative aspect-video overflow-hidden border bg-muted">
          <FadeImage
            src={post.coverImage}
            alt={`Cover photo for ${post.title}`}
            fill
            loading="eager"
            fetchPriority="high"
            sizes="(min-width: 768px) 768px, 100vw"
            className="object-cover"
          />
        </div>
      )}

      <div
        className="rich-text type-body-lg"
        // Cleaned by sanitizeRichText, so only safe formatting is left.
        dangerouslySetInnerHTML={{ __html: sanitizeRichText(post.content) }}
      />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          image: post.coverImage ? [post.coverImage] : undefined,
          datePublished: post.publishedAt?.toISOString(),
          dateModified: post.updatedAt.toISOString(),
          url: absoluteUrl(`/blog/${post.slug}`),
          author: { "@id": `${siteUrl}/#business` },
          publisher: { "@id": `${siteUrl}/#business` },
        }}
      />
    </article>
  );
}
