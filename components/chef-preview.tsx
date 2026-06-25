import Image from "next/image";
import Link from "next/link";
import { chef } from "@/lib/site-content";
import { SectionHeading } from "@/components/section-heading";

export function ChefPreview() {
  return (
    <section className="border-y border-border bg-indigo-soft py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2">
        <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
          <Image
            src={chef.image}
            alt={chef.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>

        <div>
          <SectionHeading
            eyebrow="Meet the Chef"
            eyebrowJa="シェフ紹介"
            title={chef.name}
            description={chef.bio[0]}
          />
          <p className="mt-6 leading-relaxed text-muted">{chef.bio[1]}</p>
          <Link
            href="/about"
            className="mt-8 inline-flex items-center justify-center rounded-full border border-indigo px-6 py-3 text-sm font-semibold text-indigo transition-colors hover:bg-indigo hover:text-white"
          >
            Read the Full Story
          </Link>
        </div>
      </div>
    </section>
  );
}
