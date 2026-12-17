"use client";

import Link from "next/link";
import { ShoppingBagIcon } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { formatKes } from "@/lib/format";
import { cn } from "@/lib/utils";

import { getSubtotal, useCart } from "../store";
import { CartItemRow } from "./cart-item-row";

export function CartDrawer() {
  const items = useCart((state) => state.items);
  const isOpen = useCart((state) => state.isOpen);
  const setOpen = useCart((state) => state.setOpen);

  return (
    <Sheet open={isOpen} onOpenChange={(open) => setOpen(open)}>
      <SheetTrigger
        render={
          <Button
            variant="outline"
            aria-label={`Open crate, ${items.length} items`}
          />
        }
      >
        <ShoppingBagIcon />
        <span className="hidden sm:inline">Crate</span>
        {items.length > 0 && (
          <span className="type-mono-sm bg-clay-strong px-1.5 text-background">
            {items.length}
          </span>
        )}
      </SheetTrigger>

      <SheetContent>
        <SheetHeader>
          <SheetTitle>Your Crate</SheetTitle>
        </SheetHeader>

        {items.length === 0 ? (
          <p className="type-body-md px-4 text-muted-foreground">
            Your crate is empty.
          </p>
        ) : (
          <>
            <ul className="flex-1 overflow-y-auto px-4">
              {items.map((item) => (
                <CartItemRow key={item.productId} item={item} />
              ))}
            </ul>
            <SheetFooter>
              <div className="flex items-center justify-between">
                <span className="type-label-lg">Subtotal</span>
                <span className="type-mono-md">
                  {formatKes(getSubtotal(items))}
                </span>
              </div>
              <p className="type-body-sm text-muted-foreground">
                Delivery is added at checkout.
              </p>
              <Link
                href="/checkout"
                onClick={() => setOpen(false)}
                className={cn(buttonVariants(), "h-11 w-full")}
              >
                Go to Checkout
              </Link>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}
