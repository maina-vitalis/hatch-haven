import { FadeImage } from "@/components/fade-image";
import Link from "next/link";
import { BirdIcon } from "lucide-react";

import { formatAge, formatKes } from "@/lib/format";
import { cn } from "@/lib/utils";

import type { CatalogProduct } from "../queries";
import { sexLabels } from "@/features/catalog/labels";

// priority loads the photo right away. Use it for the first row on a page.
export function ProductCard({
  product,
  priority = false,
}: {
  product: CatalogProduct;
  priority?: boolean;
}) {
  const { birdDetails: bird, hatchingEggBatch: eggs } = product;
  // Same rule as the Add to Crate button: an egg batch with fewer eggs left
  // than the minimum order cannot be bought.
  const inStock = product.stockQty >= (eggs?.minOrderEggs ?? 1);

  return (
    <Link
      href={`/catalog/${product.slug}`}
      className="flex h-full flex-col justify-between gap-3 border bg-card p-2 shadow-sm sm:gap-4 sm:p-4 transition-colors hover:border-primary"
    >
      <div className="flex flex-col gap-2">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden border bg-muted">
          {product.images[0] ? (
            <FadeImage
              src={product.images[0]}
              alt={product.name}
              fill
              preload={priority}
              sizes="(min-width: 1280px) 300px, 50vw"
              className={cn("object-cover", !inStock && "grayscale")}
            />
          ) : (
            <BirdIcon className="size-8 text-muted-foreground sm:size-12" />
          )}
          <span
            className={
              inStock
                ? "type-label-md absolute top-1 left-1 bg-success-muted px-1.5 py-0.5 sm:top-2 sm:left-2 sm:px-2 sm:py-1 text-success-muted-foreground"
                : "type-label-md absolute top-1 left-1 bg-muted px-1.5 py-0.5 sm:top-2 sm:left-2 sm:px-2 sm:py-1 text-muted-foreground"
            }
          >
            {inStock ? "Available" : "Sold Out"}
          </span>
        </div>

        <div className="flex flex-col items-start gap-1 pt-1 text-muted-foreground sm:flex-row sm:flex-wrap sm:items-center sm:justify-between sm:gap-2">
          <span className="type-mono-sm border bg-muted px-2 py-1">
            #{bird?.ringNumber ?? product.sku}
          </span>
          <span className="type-label-md">
            {bird &&
              (bird.hatchedOn
                ? `${sexLabels[bird.sex]} · ${formatAge(bird.hatchedOn)}`
                : sexLabels[bird.sex])}
            {eggs && `Min. ${eggs.minOrderEggs} eggs`}
          </span>
        </div>

        <h2 className="type-title-md line-clamp-2">{product.name}</h2>
      </div>

      <div className="flex flex-col gap-1 border-t pt-2 sm:flex-row sm:items-center sm:justify-between">
        <span
          className={cn(
            "type-mono-md",
            !inStock && "text-muted-foreground line-through",
          )}
        >
          {formatKes(product.priceKes)}
          {eggs && " / egg"}
        </span>
        <span className="type-label-md hidden text-primary sm:inline">
          View Details →
        </span>
      </div>
    </Link>
  );
}
