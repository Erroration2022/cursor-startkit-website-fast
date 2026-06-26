import type { Metadata } from "next";
import { ChefPreview } from "@/components/chef-preview";
import { FeaturedDishes } from "@/components/featured-dishes";
import { HomeStory } from "@/components/home-story";
import { OnlineOrderBanner } from "@/components/online-order-banner";
import { PageHero } from "@/components/page-hero";
import { Principles } from "@/components/principles";
import { VisitCta } from "@/components/visit-cta";
import { site } from "@/lib/site-content";

export const metadata: Metadata = {
  title: "Home",
  description: site.description,
};

export default function HomePage() {
  return (
    <>
      <PageHero
        title={site.name}
        titleJa={site.nameJa}
        subtitle={site.tagline}
        image="/images/hero-interior.png"
        imageAlt="Warm interior of fictional Demo Hanami Izakaya"
        primaryCta={{ label: "Order online", href: "/menu" }}
        secondaryCta={{ label: "Explore Our Story", href: "#story" }}
        showPetals
      />
      <OnlineOrderBanner />
      <div id="story">
        <HomeStory />
      </div>
      <Principles />
      <FeaturedDishes />
      <ChefPreview />
      <VisitCta />
    </>
  );
}
