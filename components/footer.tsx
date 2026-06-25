import Link from "next/link";
import { site } from "@/lib/site-content";

export function Footer() {
  return (
    <footer className="border-t border-border bg-indigo text-stone-300">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <p className="font-serif text-2xl text-white">{site.name}</p>
          <p className="mt-1 text-sm text-stone-400">{site.nameJa}</p>
          <p className="mt-4 max-w-md text-sm leading-relaxed">
            {site.disclaimer}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-stone-400 uppercase">
            Explore
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-stone-400 uppercase">
            Visit
          </p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>{site.address.street}</li>
            <li>{site.address.city}</li>
            <li>
              <a
                href={`tel:${site.phone.replace(/\D/g, "")}`}
                className="transition-colors hover:text-white"
              >
                {site.phone}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6 text-sm text-stone-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Fictional sample content.
          </p>
          <p>Built with Cursor & Vercel</p>
        </div>
      </div>
    </footer>
  );
}
