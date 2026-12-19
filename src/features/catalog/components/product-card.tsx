import Image from "next/image";
import Link from "next/link";
import { BirdIcon } from "lucide-react";

import { formatAge, formatKes } from "@/lib/format";

import type { CatalogProduct } from "../queries";
import { sexLabels } from "@/features/catalog/labels";

export function ProductCard({ product }: { product: CatalogProduct }) {
  const { birdDetails: bird, hatchingEggBatch: eggs } = product;
  const inStock = product.stockQty > 0;

  return (
    <Link
      href={`/catalog/${product.slug}`}
      className="flex h-full flex-col justify-between gap-4 border bg-card p-4 shadow-sm transition-colors hover:border-primary"
    >
      <div className="flex flex-col gap-2">
        <div className="relative flex aspect-square items-center justify-center overflow-hidden border bg-muted">
          {product.images[0] ? (
            <Image
              src={product.images[0]}
              alt={product.name}
              fill
              sizes="(min-width: 1280px) 300px, (min-width: 640px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <BirdIcon className="size-12 text-muted-foreground" />
          )}
          <span
            className={
              inStock
                ? "type-label-md absolute top-2 left-2 bg-success-muted px-2 py-1 text-success-muted-foreground"
                : "type-label-md absolute top-2 left-2 bg-muted px-2 py-1 text-muted-foreground"
            }
          >
            {inStock ? "Available" : "Sold Out"}
          </span>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1 text-muted-foreground">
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

        <h2 className="type-title-md">{product.name}</h2>
      </div>

      <div className="flex items-center justify-between border-t pt-2">
        <span className="type-mono-md">
          {formatKes(product.priceKes)}
          {eggs && " / egg"}
        </span>
        <span className="type-label-md text-primary">View Details →</span>
      </div>
    </Link>
  );
}
