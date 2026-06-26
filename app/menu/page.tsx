import type { Metadata } from "next";
import Image from "next/image";
import { MenuList } from "@/components/menu-list";
import { PageHero } from "@/components/page-hero";
import { menuCategories } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Menu",
  description:
    "Explore our fictional izakaya menu — small plates, yakitori, sashimi, mains, desserts, and drinks.",
};

export default function MenuPage() {
  const totalItems = menuCategories.reduce(
    (sum, category) => sum + category.items.length,
    0,
  );

  return (
    <>
      <PageHero
        title="Seasonal menu"
        titleJa="お品書き"
        subtitle={`${totalItems} sample dishes — add to cart, adjust quantities, and preview Square & Clover checkout UI.`}
        image="/images/food-spread.png"
        imageAlt="Fictional Japanese izakaya food spread"
        primaryCta={{ label: "Start ordering", href: "#small-plates" }}
        secondaryCta={{ label: "View cart", href: "/checkout" }}
      />

      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="relative -mt-10 overflow-hidden rounded-2xl border border-border bg-surface shadow-lg">
          <div className="relative aspect-[21/9]">
            <Image
              src="/images/food-spread.png"
              alt="Featured dishes from the sample menu"
              fill
              className="object-cover"
              sizes="(max-width: 1152px) 100vw, 1152px"
            />
          </div>
          <div className="grid gap-4 border-t border-border p-6 sm:grid-cols-3">
            {menuCategories.slice(0, 3).map((category) => (
              <a
                key={category.title}
                href={`#${category.title.toLowerCase().replace(/\s+/g, "-")}`}
                className="rounded-xl bg-background px-4 py-3 text-sm transition-colors hover:bg-accent-soft"
              >
                <span className="font-medium">{category.title}</span>
                <span className="mt-1 block text-muted">{category.titleJa}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <MenuList />
      </section>
    </>
  );
}
