import { site } from "@/lib/site-content";

export function Footer() {
  return (
    <footer className="border-t border-border bg-stone-900 text-stone-400">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="font-serif text-lg text-white">{site.name}</p>
          <p className="text-sm">{site.nameJa}</p>
        </div>
        <p className="text-sm">
          © {new Date().getFullYear()} {site.name}. Sample site built with
          Cursor & Vercel.
        </p>
      </div>
    </footer>
  );
}
