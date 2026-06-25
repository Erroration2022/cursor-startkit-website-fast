import { site } from "@/lib/site-content";

export function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">
            Our Story
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight">
            A neighborhood table for every occasion
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">
            {site.description}
          </p>
          <p className="mt-4 leading-relaxed text-muted">
            Whether you are stopping by after work for yakitori and sake, or
            gathering friends for a relaxed dinner, we keep things simple:
            quality ingredients, thoughtful preparation, and a warm welcome.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {[
            { value: "2018", label: "Opened our doors" },
            { value: "Daily", label: "Fresh fish delivery" },
            { value: "40+", label: "Seasonal menu items" },
            { value: "Family", label: "Owned and operated" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-border bg-surface p-6 shadow-sm"
            >
              <p className="font-serif text-3xl font-semibold text-accent">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
