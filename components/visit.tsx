import { site } from "@/lib/site-content";

export function Visit() {
  return (
    <section id="visit" className="mx-auto max-w-6xl px-6 py-24">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <p className="text-sm font-medium tracking-[0.2em] text-accent uppercase">
            Visit Us
          </p>
          <h2 className="mt-3 font-serif text-4xl font-semibold tracking-tight">
            Hours & location
          </h2>

          <div className="mt-8 space-y-6">
            <div>
              <h3 className="text-sm font-semibold tracking-wide uppercase">
                Address
              </h3>
              <p className="mt-2 text-muted">
                {site.address.street}
                <br />
                {site.address.city}
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold tracking-wide uppercase">
                Contact
              </h3>
              <p className="mt-2 text-muted">
                <a
                  href={`tel:${site.phone.replace(/\D/g, "")}`}
                  className="transition-colors hover:text-accent"
                >
                  {site.phone}
                </a>
                <br />
                <a
                  href={`mailto:${site.email}`}
                  className="transition-colors hover:text-accent"
                >
                  {site.email}
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-sm font-semibold tracking-wide uppercase">
                Hours
              </h3>
              <ul className="mt-2 space-y-2">
                {site.hours.map((row) => (
                  <li
                    key={row.days}
                    className="flex justify-between gap-4 text-muted"
                  >
                    <span>{row.days}</span>
                    <span>{row.time}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-border bg-accent-soft">
          <div className="flex h-full min-h-80 flex-col justify-between p-8">
            <div>
              <p className="font-serif text-2xl font-semibold">
                Walk-ins welcome
              </p>
              <p className="mt-3 leading-relaxed text-muted">
                For groups of six or more, call ahead and we will save you a
                table. Street parking is available on Cherry Blossom Lane after
                5 PM.
              </p>
            </div>
            <a
              href={`tel:${site.phone.replace(/\D/g, "")}`}
              className="mt-8 inline-flex w-fit items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent/90"
            >
              Call {site.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
