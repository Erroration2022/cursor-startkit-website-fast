import { homeStory } from "@/lib/site-content";
import { SectionHeading } from "@/components/section-heading";

export function HomeStory() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <SectionHeading
        eyebrow={homeStory.title}
        eyebrowJa={homeStory.titleJa}
        title="A neighborhood table with seasonal heart"
        description="Every izakaya has a story. Ours is fictional — but the values behind it reflect real Japanese dining traditions."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        {homeStory.paragraphs.map((paragraph, index) => (
          <p
            key={paragraph.slice(0, 48)}
            className={`leading-relaxed text-muted ${
              index === 0 ? "font-serif text-lg text-foreground lg:col-span-2" : ""
            }`}
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
