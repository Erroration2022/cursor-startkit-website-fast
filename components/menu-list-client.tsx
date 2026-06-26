"use client";

import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { SectionHeading } from "@/components/section-heading";
import type { MenuItemRecord } from "@/lib/menu-utils";
import { menuCategories } from "@/lib/site-content";

type MenuListClientProps = {
  items: MenuItemRecord[];
};

export function MenuListClient({ items }: MenuListClientProps) {
  const itemsByCategory = menuCategories.map((category) => ({
    ...category,
    records: items.filter((item) => item.category === category.title),
  }));

  return (
    <div className="space-y-20">
      {itemsByCategory.map((category, categoryIndex) => (
        <RevealOnScroll key={category.title} delay={categoryIndex * 80}>
          <section
            id={category.title.toLowerCase().replace(/\s+/g, "-")}
            className="scroll-mt-28"
          >
            <SectionHeading
              eyebrow={category.titleJa}
              title={category.title}
              description={category.description}
            />

            <ul className="mt-10 space-y-4">
              {category.records.map((item, itemIndex) => (
                <li
                  key={item.id}
                  className="group rounded-2xl border border-border bg-surface p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-lg sm:p-6"
                  style={{ transitionDelay: `${itemIndex * 30}ms` }}
                >
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="max-w-xl">
                      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                        <h3 className="font-medium text-foreground transition-colors group-hover:text-accent">
                          {item.name}
                        </h3>
                        <span className="text-sm text-muted">{item.nameJa}</span>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                      <p className="mt-3 font-serif text-lg font-semibold text-accent sm:hidden">
                        {item.price}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-4">
                      <p className="hidden font-serif text-lg font-semibold text-accent sm:block">
                        {item.price}
                      </p>
                      <AddToCartButton item={item} />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </RevealOnScroll>
      ))}
    </div>
  );
}
