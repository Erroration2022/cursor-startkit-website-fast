import Link from "next/link";
import { FeaturedDishesClient } from "@/components/featured-dishes-client";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { SectionHeading } from "@/components/section-heading";
import { featuredDishes } from "@/lib/site-content";
import { getAllMenuItems } from "@/lib/menu-utils";

export function FeaturedDishes() {
  const menuItems = getAllMenuItems();

  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <RevealOnScroll>
        <SectionHeading
          eyebrow="From the Kitchen"
          eyebrowJa="厨房より"
          title="Guest favorites this season"
          description="A few plates that capture our approach — charcoal, seasonality, and balance on every plate."
        />
      </RevealOnScroll>

      <FeaturedDishesClient dishes={featuredDishes} menuItems={menuItems} />

      <RevealOnScroll>
        <div className="mt-12 text-center">
          <Link
            href="/menu"
            className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
          >
            View Full Menu & Order
          </Link>
        </div>
      </RevealOnScroll>
    </section>
  );
}
