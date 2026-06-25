import Image from "next/image";
import Link from "next/link";
import { featuredDishes } from "@/lib/site-content";
import { SectionHeading } from "@/components/section-heading";

export function FeaturedDishes() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow="From the Kitchen"
        eyebrowJa="厨房より"
        title="Guest favorites this season"
        description="A few plates that capture our approach — charcoal, seasonality, and balance on every plate."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-3">
        {featuredDishes.map((dish, index) => (
          <article
            key={dish.name}
            className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={dish.image}
                alt={dish.name}
                fill
                className="object-cover"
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
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <Link
          href="/menu"
          className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
        >
          View Full Menu
        </Link>
      </div>
    </section>
  );
}
