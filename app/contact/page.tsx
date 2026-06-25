import type { Metadata } from "next";
import { ContactDetails } from "@/components/contact-details";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Fictional contact details, hours, and reservation information for the Demo Hanami Izakaya sample site.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        title="Contact & reservations"
        titleJa="ご予約・お問い合わせ"
        subtitle="All details below are sample placeholders for demonstration purposes only."
        image="/images/hero-interior.png"
        imageAlt="Fictional izakaya interior for contact page"
        primaryCta={{
          label: `Email ${site.email}`,
          href: `mailto:${site.email}`,
        }}
        secondaryCta={{
          label: `Call ${site.phone}`,
          href: `tel:${site.phone.replace(/\D/g, "")}`,
        }}
      />
      <ContactDetails />
    </>
  );
}
