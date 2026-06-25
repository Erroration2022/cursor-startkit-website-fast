import { principles } from "@/lib/site-content";
import { SectionHeading } from "@/components/section-heading";

export function Principles() {
  return (
    <section className="pattern-washi border-y border-border bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          eyebrow="Our Values"
          eyebrowJa="価値観"
          title="Principles that guide our kitchen"
          description="Japanese dining culture is built on respect — for ingredients, for craft, and for the guest at the table."
          align="center"
        />

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item) => (
            <article
              key={item.kanji}
              className="group rounded-2xl border border-border bg-background p-6 transition-shadow hover:shadow-lg"
            >
              <p className="font-serif text-4xl text-accent">{item.kanji}</p>
              <p className="mt-2 text-xs font-medium tracking-[0.2em] text-gold uppercase">
                {item.romaji}
              </p>
              <h3 className="mt-4 font-serif text-xl font-semibold">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
