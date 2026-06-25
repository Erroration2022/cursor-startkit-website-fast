import Image from "next/image";
import { chef } from "@/lib/site-content";
import { SectionHeading } from "@/components/section-heading";

export function ChefProfile() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-xl lg:sticky lg:top-28 lg:self-start">
          <Image
            src={chef.image}
            alt={chef.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 40vw"
            priority
          />
        </div>

        <div>
          <SectionHeading
            eyebrow="Head Chef"
            eyebrowJa="料理長"
            title={chef.name}
            description={chef.title}
          />

          <div className="mt-8 space-y-5 leading-relaxed text-muted">
            {chef.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12">
            <h3 className="font-serif text-2xl font-semibold">Sample timeline</h3>
            <ol className="mt-6 space-y-4 border-l-2 border-accent/30 pl-6">
              {chef.milestones.map((item) => (
                <li key={item.year} className="relative">
                  <span className="absolute -left-[1.6rem] top-1.5 h-2.5 w-2.5 rounded-full bg-accent" />
                  <p className="text-sm font-semibold text-accent">{item.year}</p>
                  <p className="mt-1 text-muted">{item.event}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
