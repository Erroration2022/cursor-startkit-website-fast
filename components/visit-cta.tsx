import Link from "next/link";
import { site } from "@/lib/site-content";
import { SectionHeading } from "@/components/section-heading";

export function VisitCta() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-sm">
        <div className="grid lg:grid-cols-2">
          <div className="p-8 sm:p-12">
            <SectionHeading
              eyebrow="Visit Us"
              eyebrowJa="ご来店"
              title="Plan your evening"
              description="Walk-ins welcome for our sample demo. For groups or special requests, reach out by phone or email."
            />

            <dl className="mt-8 space-y-5 text-sm">
              <div>
                <dt className="font-semibold uppercase tracking-wide text-foreground">
                  Address
                </dt>
                <dd className="mt-1 text-muted">
                  {site.address.street}
                  <br />
                  {site.address.city}
                </dd>
              </div>
              <div>
                <dt className="font-semibold uppercase tracking-wide text-foreground">
                  Hours
                </dt>
                <dd className="mt-1 space-y-1 text-muted">
                  {site.hours.map((row) => (
                    <div key={row.days} className="flex justify-between gap-4">
                      <span>{row.days}</span>
                      <span>{row.time}</span>
                    </div>
                  ))}
                </dd>
              </div>
            </dl>
          </div>

          <div className="flex flex-col justify-between bg-accent-soft p-8 sm:p-12">
            <div>
              <p className="font-serif text-2xl font-semibold text-accent">
                Sample reservations
              </p>
              <p className="mt-4 leading-relaxed text-muted">
                This contact flow is for demonstration only. Use the buttons below
                to explore how a real restaurant site might handle bookings.
              </p>
            </div>
            <div className="mt-8 flex flex-col gap-3">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent-dark"
              >
                Contact & Reserve
              </Link>
              <a
                href={`tel:${site.phone.replace(/\D/g, "")}`}
                className="inline-flex items-center justify-center rounded-full border border-accent/30 px-6 py-3 text-sm font-semibold text-accent transition-colors hover:bg-white"
              >
                Call {site.phone}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
