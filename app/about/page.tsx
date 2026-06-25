import type { Metadata } from "next";
import { ChefProfile } from "@/components/chef-profile";
import { PageHero } from "@/components/page-hero";
import { Principles } from "@/components/principles";
import { chef } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "About",
  description: `Meet ${chef.name} and learn the fictional story behind our sample izakaya.`,
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Our chefs, our craft"
        titleJa="職人の心"
        subtitle="Behind every sample dish is a philosophy of patience, seasonality, and respect for the guest."
        image="/images/chef-portrait.png"
        imageAlt="Fictional head chef portrait for sample website"
      />
      <ChefProfile />
      <Principles />
    </>
  );
}
