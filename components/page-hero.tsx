import Image from "next/image";
import Link from "next/link";
import { FloatingPetals } from "@/components/effects/floating-petals";

type PageHeroProps = {
  title: string;
  titleJa?: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
  showPetals?: boolean;
};

export function PageHero({
  title,
  titleJa,
  subtitle,
  image,
  imageAlt,
  primaryCta,
  secondaryCta,
  showPetals = false,
}: PageHeroProps) {
  return (
    <section className="relative min-h-[55vh] overflow-hidden bg-stone-900 text-white">
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          className="animate-ken-burns object-cover opacity-60"
          sizes="100vw"
        />
      </div>
      {showPetals ? <FloatingPetals /> : null}
      <div
        className="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/70 to-stone-950/40"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-20 pattern-washi"
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[55vh] max-w-6xl flex-col justify-center px-6 py-20">
        {titleJa ? (
          <p className="mb-3 font-serif text-lg tracking-[0.3em] text-red-200/90">
            {titleJa}
          </p>
        ) : null}
        <h1 className="animate-fade-up max-w-3xl font-serif text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
          {title}
        </h1>
        <p
          className="animate-fade-up mt-6 max-w-2xl text-lg leading-relaxed text-stone-300"
          style={{ animationDelay: "0.15s" }}
        >
          {subtitle}
        </p>

        {primaryCta || secondaryCta ? (
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            {primaryCta ? (
              <Link
                href={primaryCta.href}
                className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-100"
              >
                {primaryCta.label}
              </Link>
            ) : null}
            {secondaryCta ? (
              <Link
                href={secondaryCta.href}
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {secondaryCta.label}
              </Link>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
