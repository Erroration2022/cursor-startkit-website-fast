import Link from "next/link";
import { site } from "@/lib/site-content";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-4">
        <Link href="/" className="flex flex-col leading-none">
          <span className="font-serif text-xl font-semibold tracking-tight text-foreground">
            {site.name}
          </span>
          <span className="mt-1 text-xs tracking-[0.2em] text-muted uppercase">
            {site.nameJa}
          </span>
        </Link>

        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-8 sm:flex"
        >
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={`tel:${site.phone.replace(/\D/g, "")}`}
          className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent/90"
        >
          Call to Reserve
        </a>
      </div>
    </header>
  );
}
