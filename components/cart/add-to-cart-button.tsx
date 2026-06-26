"use client";

import { useCart } from "@/components/cart/cart-provider";
import type { MenuItemRecord } from "@/lib/menu-utils";

type AddToCartButtonProps = {
  item: MenuItemRecord;
  compact?: boolean;
};

export function AddToCartButton({ item, compact = false }: AddToCartButtonProps) {
  const { addItem, lastAddedId } = useCart();
  const justAdded = lastAddedId === item.id;

  return (
    <button
      type="button"
      onClick={() => addItem(item)}
      className={`shrink-0 rounded-full font-semibold transition-all ${
        compact
          ? "px-4 py-2 text-xs"
          : "px-5 py-2.5 text-sm"
      } ${
        justAdded
          ? "scale-105 bg-emerald-700 text-white"
          : "bg-accent text-white hover:bg-accent-dark hover:shadow-md"
      }`}
    >
      {justAdded ? "Added ✓" : "Add to cart"}
    </button>
  );
}
