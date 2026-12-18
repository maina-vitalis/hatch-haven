import Image from "next/image";
import { BirdIcon, MessageCircleIcon } from "lucide-react";
import { site } from "@/lib/site";

import { buttonVariants } from "@/components/ui/button";
import { formatKes } from "@/lib/format";
import { cn } from "@/lib/utils";

import type { CatalogProduct } from "../queries";
import { ProductSpecs } from "./product-specs";
import { AddToCartButton } from "@/features/cart/components/add-to-cart-button";

export function ProductDetail({ product }: { product: CatalogProduct }) {
  const { birdDetails: bird, hatchingEggBatch: eggs } = product;
  const inStock = product.stockQty > 0;
  const reference = `#${bird?.ringNumber ?? product.sku}`;
  const message = `Hello, I am interested in ${product.name} (${reference}).`;
  const whatsappUrl = `https://wa.me/${process.env.WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <div className="grid gap-8 lg:grid-cols-2 lg:gap-12">
      <div className="relative flex aspect-square items-center justify-center overflow-hidden border bg-muted">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            preload
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        ) : (
          <BirdIcon className="size-24 text-muted-foreground" />
        )}
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "type-label-md px-2 py-1",
              inStock
                ? "bg-success-muted text-success-muted-foreground"
                : "bg-muted text-muted-foreground",
            )}
          >
            {inStock ? "Available" : "Sold Out"}
          </span>
          <span className="type-mono-sm border bg-muted px-2 py-1 text-muted-foreground">
            {reference}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          <h1 className="type-headline-lg">{product.name}</h1>
          <p className="font-mono text-2xl font-medium tabular-nums">
            {formatKes(product.priceKes)}
            {eggs && " / egg"}
          </p>
        </div>

        <p className="type-body-lg text-muted-foreground">
          {product.description}
        </p>

        <ProductSpecs product={product} />
        <AddToCartButton
          item={{
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.images[0],
            priceKes: product.priceKes,
            minQuantity: eggs?.minOrderEggs ?? 1,
            maxQuantity: product.stockQty,
          }}
        />

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonVariants({ variant: "outline" }), "h-11")}
        >
          <MessageCircleIcon />
          Ask the Breeder on WhatsApp
        </a>

        <div className="border bg-card p-4">
          <h2 className="type-title-md">Delivery &amp; Pickup</h2>
          <p className="type-body-md mt-1 text-muted-foreground">
            Countrywide crate delivery, or free pickup at our farm in{" "}
            {site.town}, where you can inspect your order before you take it
            home.
          </p>
        </div>
      </div>
    </div>
  );
}
