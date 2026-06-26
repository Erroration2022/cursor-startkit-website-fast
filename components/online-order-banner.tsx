import Link from "next/link";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";

export function OnlineOrderBanner() {
  return (
    <RevealOnScroll>
      <section className="border-b border-border bg-accent text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-sm font-semibold tracking-[0.2em] uppercase">
              New · Online ordering
            </p>
            <p className="mt-1 font-serif text-xl">
              Build a cart, choose pickup or delivery, preview Square & Clover checkout UI
            </p>
          </div>
          <Link
            href="/menu"
            className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-accent transition-colors hover:bg-stone-100"
          >
            Start your order
          </Link>
        </div>
      </section>
    </RevealOnScroll>
  );
}
