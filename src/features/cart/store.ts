import { create } from "zustand";
import { persist } from "zustand/middleware";

export type CartItem = {
  productId: string;
  slug: string;
  name: string;
  // Optional: carts saved before photos were added do not have it.
  image?: string;
  priceKes: number;
  quantity: number;
  minQuantity: number;
  maxQuantity: number;
};

type CartStore = {
  items: CartItem[];
  isOpen: boolean;
  setOpen: (isOpen: boolean) => void;
  addItem: (item: Omit<CartItem, "quantity">) => void;
  setQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
};

function clamp(quantity: number, min: number, max: number) {
  return Math.min(Math.max(quantity, min), max);
}

export const useCart = create<CartStore>()(
  persist(
    (set) => ({
      items: [],
      isOpen: false,

      setOpen: (isOpen) => set({ isOpen }),
      addItem: (item) =>
        set((state) => {
          const existing = state.items.find(
            (i) => i.productId === item.productId,
          );

          const quantity = clamp(
            existing ? existing.quantity + 1 : item.minQuantity,
            item.minQuantity,
            item.maxQuantity,
          );

          const updated = { ...item, quantity };

          return {
            isOpen: true,
            items: existing
              ? state.items.map((i) =>
                  i.productId == item.productId ? updated : i,
                )
              : [...state.items, updated],
          };
        }),

      setQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((i) =>
            i.productId === productId
              ? {
                  ...i,
                  quantity: clamp(quantity, i.minQuantity, i.maxQuantity),
                }
              : i,
          ),
        })),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((i) => i.productId !== productId),
        })),

      clear: () => set({ items: [] }),
    }),
    {
      name: "hatch-haven-cart",
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export function getSubtotal(items: CartItem[]) {
  return items.reduce((sum, i) => sum + i.priceKes * i.quantity, 0);
}
