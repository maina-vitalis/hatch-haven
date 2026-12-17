"use client";

import Link from "next/link";
import { MinusIcon, PlusIcon, Trash2Icon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { formatKes } from "@/lib/format";

import { useCart, type CartItem } from "../store";

export function CartItemRow({ item }: { item: CartItem }) {
  const setQuantity = useCart((state) => state.setQuantity);
  const removeItem = useCart((state) => state.removeItem);
  const setOpen = useCart((state) => state.setOpen);

  return (
    <li className="flex flex-col gap-3 border-b py-4">
      <div className="flex items-start justify-between gap-4">
        <Link
          href={`/catalog/${item.slug}`}
          onClick={() => setOpen(false)}
          className="type-title-md hover:text-primary"
        >
          {item.name}
        </Link>
        <Button
          variant="ghost"
          size="icon"
          aria-label={`Remove ${item.name}`}
          onClick={() => removeItem(item.productId)}
        >
          <Trash2Icon />
        </Button>
      </div>

      <div className="flex items-center justify-between">
        {item.maxQuantity > 1 ? (
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              aria-label="Decrease quantity"
              disabled={item.quantity <= item.minQuantity}
              onClick={() => setQuantity(item.productId, item.quantity - 1)}
            >
              <MinusIcon />
            </Button>
            <span className="type-mono-md w-8 text-center">
              {item.quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              aria-label="Increase quantity"
              disabled={item.quantity >= item.maxQuantity}
              onClick={() => setQuantity(item.productId, item.quantity + 1)}
            >
              <PlusIcon />
            </Button>
          </div>
        ) : (
          <span className="type-body-sm text-muted-foreground">
            Only 1 available
          </span>
        )}
        <span className="type-mono-md">
          {formatKes(item.priceKes * item.quantity)}
        </span>
      </div>
    </li>
  );
}
