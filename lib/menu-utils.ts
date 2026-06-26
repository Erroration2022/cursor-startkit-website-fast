import { menuCategories } from "@/lib/site-content";

export type MenuItemRecord = {
  id: string;
  name: string;
  nameJa: string;
  price: string;
  priceCents: number;
  description: string;
  category: string;
  categoryJa: string;
};

export function slugify(value: string): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export function parsePriceCents(price: string): number {
  const dollars = Number.parseFloat(price.replace(/[^0-9.]/g, ""));
  return Math.round(dollars * 100);
}

export function formatCents(cents: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(cents / 100);
}

export function getAllMenuItems(): MenuItemRecord[] {
  return menuCategories.flatMap((category) =>
    category.items.map((item) => ({
      id: `${slugify(category.title)}-${slugify(item.name)}`,
      name: item.name,
      nameJa: item.nameJa,
      price: item.price,
      priceCents: parsePriceCents(item.price),
      description: item.description,
      category: category.title,
      categoryJa: category.titleJa,
    })),
  );
}

export function getMenuItemById(id: string): MenuItemRecord | undefined {
  return getAllMenuItems().find((item) => item.id === id);
}

export const TAX_RATE = 0.08875;
export const PICKUP_FEE_CENTS = 0;
export const DELIVERY_FEE_CENTS = 499;
