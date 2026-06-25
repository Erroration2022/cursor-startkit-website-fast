import { menuCategories } from "@/lib/site-content";

export function Menu() {
  return (
    <section id="menu" className="border-y border-border bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">
            Menu Highlights
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight">
            Seasonal favorites
          </h2>
          <p className="mt-4 text-lg text-muted">
            A taste of what we serve nightly. Ask your server about today&apos;s
            specials and chef recommendations.
          </p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-3">
          {menuCategories.map((category) => (
            <div key={category.title}>
              <div className="mb-6 border-b border-border pb-4">
                <h3 className="font-serif text-2xl font-semibold">
                  {category.title}
                </h3>
                <p className="mt-1 text-sm text-muted">{category.titleJa}</p>
              </div>

              <ul className="space-y-6">
                {category.items.map((item) => (
                  <li key={item.name}>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-muted">{item.nameJa}</p>
                      </div>
                      <p className="shrink-0 font-medium text-accent">
                        {item.price}
                      </p>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
