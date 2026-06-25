import { site, contactInfo } from "@/lib/site-content";
import { SectionHeading } from "@/components/section-heading";

export function ContactDetails() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <div className="grid gap-12 lg:grid-cols-2">
        <div>
          <SectionHeading
            eyebrow="Contact"
            eyebrowJa="お問い合わせ"
            title="Reach our sample team"
            description={contactInfo.reservationNote}
          />

          <dl className="mt-10 space-y-8">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <dt className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                Phone
              </dt>
              <dd className="mt-2">
                <a
                  href={`tel:${site.phone.replace(/\D/g, "")}`}
                  className="text-lg font-medium transition-colors hover:text-accent"
                >
                  {site.phone}
                </a>
              </dd>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <dt className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                Email
              </dt>
              <dd className="mt-2">
                <a
                  href={`mailto:${site.email}`}
                  className="text-lg font-medium transition-colors hover:text-accent"
                >
                  {site.email}
                </a>
              </dd>
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <dt className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">
                Address
              </dt>
              <dd className="mt-2 text-muted">
                {site.address.street}
                <br />
                {site.address.city}
              </dd>
            </div>
          </dl>
        </div>

        <div className="space-y-6">
          <div className="rounded-2xl border border-border bg-surface p-6">
            <h3 className="font-serif text-xl font-semibold">Hours</h3>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              {site.hours.map((row) => (
                <li key={row.days} className="flex justify-between gap-4 border-b border-border/60 pb-3 last:border-0">
                  <span className="font-medium text-foreground">{row.days}</span>
                  <span>{row.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-border bg-indigo-soft p-6">
            <h3 className="font-serif text-xl font-semibold text-indigo">
              Good to know
            </h3>
            <ul className="mt-4 space-y-4 text-sm leading-relaxed text-muted">
              <li>{contactInfo.parking}</li>
              <li>{contactInfo.accessibility}</li>
              <li>{contactInfo.privateEvents}</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-dashed border-amber-300 bg-amber-50 p-6 text-sm text-amber-950">
            <p className="font-medium">Demo notice</p>
            <p className="mt-2 leading-relaxed">
              Forms and live reservations are not connected on this sample site.
              In a production build, this section could link to OpenTable, Resy,
              or a simple contact form backed by email.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
