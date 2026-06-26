import { principles } from "@/lib/site-content";
import { RevealOnScroll } from "@/components/effects/reveal-on-scroll";
import { SectionHeading } from "@/components/section-heading";

export function Principles() {
  return (
    <section className="pattern-washi border-y border-border bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <RevealOnScroll>
          <SectionHeading
            eyebrow="Our Values"
            eyebrowJa="価値観"
            title="Principles that guide our kitchen"
            description="Japanese dining culture is built on respect — for ingredients, for craft, and for the guest at the table."
            align="center"
          />
        </RevealOnScroll>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {principles.map((item, index) => (
            <RevealOnScroll key={item.kanji} delay={index * 100}>
              <article className="group h-full rounded-2xl border border-border bg-background p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-lg">
                <p className="font-serif text-4xl text-accent transition-transform group-hover:scale-110">
                  {item.kanji}
                </p>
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
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
