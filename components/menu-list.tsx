import { menuCategories } from "@/lib/site-content";
import { SectionHeading } from "@/components/section-heading";

export function MenuList() {
  return (
    <div className="space-y-20">
      {menuCategories.map((category) => (
        <section key={category.title} id={category.title.toLowerCase().replace(/\s+/g, "-")}>
          <SectionHeading
            eyebrow={category.titleJa}
            title={category.title}
            description={category.description}
          />

          <ul className="mt-10 divide-y divide-border rounded-2xl border border-border bg-surface">
            {category.items.map((item) => (
              <li
                key={item.name}
                className="flex flex-col gap-3 px-6 py-5 sm:flex-row sm:items-start sm:justify-between"
              >
                <div className="max-w-xl">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="font-medium text-foreground">{item.name}</h3>
                    <span className="text-sm text-muted">{item.nameJa}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
                <p className="shrink-0 font-serif text-lg font-semibold text-accent">
                  {item.price}
                </p>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
