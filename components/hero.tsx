import { site } from "@/lib/site-content";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-stone-900 text-white">
      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(185,28,28,0.35),transparent_45%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.08),transparent_35%),linear-gradient(to_bottom,rgba(28,25,23,0.2),rgba(28,25,23,0.85))]"
        aria-hidden
      />
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "repeating-linear-gradient(90deg, transparent, transparent 48px, rgba(255,255,255,0.03) 48px, rgba(255,255,255,0.03) 49px)",
        }}
        aria-hidden
      />

      <div className="relative mx-auto flex min-h-[70vh] max-w-6xl flex-col justify-center px-6 py-24">
        <p className="mb-4 text-sm font-medium tracking-[0.25em] text-red-200 uppercase">
          Welcome
        </p>
        <h1 className="max-w-3xl font-serif text-5xl leading-tight font-semibold tracking-tight sm:text-6xl">
          {site.name}
          <span className="mt-2 block text-3xl font-normal text-stone-300 sm:text-4xl">
            {site.nameJa}
          </span>
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-stone-300">
          {site.tagline}
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-stone-900 transition-colors hover:bg-stone-100"
          >
            View Menu
          </a>
          <a
            href="#visit"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
          >
            Plan Your Visit
          </a>
        </div>
      </div>
    </section>
  );
}
