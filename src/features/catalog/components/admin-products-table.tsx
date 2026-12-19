"use client";

import Image from "next/image";
import { createColumnHelper } from "@tanstack/react-table";
import { BirdIcon } from "lucide-react";

import { DataTable, dataTableFeatures } from "@/components/data-table";
import { formatAge, formatKes } from "@/lib/format";
import { cn } from "@/lib/utils";

import { categoryLabels, sexLabels } from "../labels";
import type { getAllProducts } from "../queries";
import { DeleteProductButton } from "./delete-product-button";
import { FeatureSwitch } from "./feature-switch";
import { PublishSwitch } from "./publish-switch";
import Link from "next/link";
import { Button } from "@/components/ui/button";

type Product = Awaited<ReturnType<typeof getAllProducts>>[number];

const helper = createColumnHelper<typeof dataTableFeatures, Product>();

function getDetails({ birdDetails: bird, hatchingEggBatch: eggs }: Product) {
  if (bird) {
    return [
      bird.breed,
      sexLabels[bird.sex],
      bird.hatchedOn ? formatAge(bird.hatchedOn) : null,
    ]
      .filter(Boolean)
      .join(" · ");
  }

  if (eggs) return `${eggs.breed} · Minimum ${eggs.minOrderEggs}`;

  return "";
}

const columns = helper.columns([
  helper.accessor(
    ({ name, sku, birdDetails }) =>
      [name, sku, birdDetails?.ringNumber].filter(Boolean).join(" "),
    {
      id: "product",
      header: "Product",
      cell: ({ row: { original: product } }) => (
        <div className="flex items-center gap-3">
          <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden border bg-muted">
            {product.images[0] ? (
              <Image
                src={product.images[0]}
                alt=""
                fill
                sizes="48px"
                className="object-cover"
              />
            ) : (
              <BirdIcon className="size-5 text-muted-foreground" />
            )}
          </div>
          <div>
            <p className="type-title-md">{product.name}</p>
            <p className="type-mono-sm text-muted-foreground">
              {product.birdDetails?.ringNumber ?? product.sku}
            </p>
          </div>
        </div>
      ),
    },
  ),

  helper.accessor((product) => categoryLabels[product.category], {
    id: "category",
    header: "Category",
  }),

  helper.accessor(getDetails, {
    id: "details",
    header: "Details",
    enableSorting: false,
  }),

  helper.accessor("priceKes", {
    header: "Price",
    cell: ({ getValue }) => (
      <span className="type-mono-sm">{formatKes(getValue())}</span>
    ),
  }),

  helper.accessor("stockQty", {
    header: "Stock",
    cell: ({ getValue }) => (
      <span
        className={cn(
          "type-mono-sm",
          getValue() === 0 &&
            "bg-warning-muted px-2 py-1 text-warning-muted-foreground",
        )}
      >
        {getValue() === 0 ? "Sold Out" : getValue()}
      </span>
    ),
  }),

  helper.display({
    id: "published",
    header: "In Store",
    cell: ({ row: { original: product } }) => (
      <PublishSwitch
        productId={product.id}
        name={product.name}
        isPublished={product.isPublished}
      />
    ),
  }),

  helper.display({
    id: "featured",
    header: "Featured",
    cell: ({ row: { original: product } }) => (
      <FeatureSwitch
        productId={product.id}
        name={product.name}
        isFeatured={product.isFeatured}
      />
    ),
  }),

  helper.display({
    id: "actions",
    header: "Action",
    cell: ({ row: { original: product } }) => (
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          nativeButton={false}
          render={
            <Link
              href={`/admin/products/${product.id}`}
              aria-label={`Edit ${product.name}`}
            />
          }
        >
          Edit
        </Button>
        <DeleteProductButton productId={product.id} name={product.name} />
      </div>
    ),
  }),
]);

export function AdminProductsTable({ products }: { products: Product[] }) {
  return (
    <DataTable
      columns={columns}
      data={products}
      getRowId={(product) => product.id}
      searchLabel="Search name, SKU or ring number"
    />
  );
}
