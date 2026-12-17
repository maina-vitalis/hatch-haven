"use client";

import { ShoppingBagIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

import { useCart, type CartItem } from "../store";

export function AddToCartButton({
  item,
}: {
  item: Omit<CartItem, "quantity">;
}) {
  const addItem = useCart((state) => state.addItem);
  const soldOut = item.maxQuantity < item.minQuantity;

  return (
    <Button
      className="h-11 w-full"
      disabled={soldOut}
      onClick={() => addItem(item)}
    >
      <ShoppingBagIcon />
      {soldOut ? "Sold Out" : "Add to Crate"}
    </Button>
  );
}
