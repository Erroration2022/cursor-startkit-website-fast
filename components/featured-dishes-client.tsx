"use client";

import Image from "next/image";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import type { MenuItemRecord } from "@/lib/menu-utils";
import { slugify } from "@/lib/menu-utils";

type FeaturedDish = {
  name: string;
  nameJa: string;
  description: string;
  image: string;
};

type FeaturedDishesClientProps = {
  dishes: readonly FeaturedDish[];
  menuItems: MenuItemRecord[];
};

function findMenuItem(
  menuItems: MenuItemRecord[],
  dishName: string,
): MenuItemRecord | undefined {
  return menuItems.find(
    (item) => slugify(item.name) === slugify(dishName) || item.name.includes(dishName.split("'")[0]),
  );
}

export function FeaturedDishesClient({
  dishes,
  menuItems,
}: FeaturedDishesClientProps) {
  return (
    <div className="mt-14 grid gap-8 lg:grid-cols-3">
      {dishes.map((dish, index) => {
        const menuItem =
          menuItems.find((item) => item.name === dish.name) ??
          findMenuItem(menuItems, dish.name);

        return (
          <RevealOnScroll key={dish.name} delay={index * 120}>
            <article className="group overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  priority={index === 0}
                />
              </div>
              <div className="p-6">
                <p className="text-sm text-muted">{dish.nameJa}</p>
                <h3 className="mt-1 font-serif text-xl font-semibold">
                  {dish.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {dish.description}
                </p>
                {menuItem ? (
                  <div className="mt-5">
                    <AddToCartButton item={menuItem} compact />
                  </div>
                ) : null}
              </div>
            </article>
          </RevealOnScroll>
        );
      })}
    </div>
  );
}
