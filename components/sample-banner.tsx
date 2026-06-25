import { site } from "@/lib/site-content";

export function SampleBanner() {
  return (
    <div className="border-b border-amber-200/60 bg-amber-50 px-4 py-2 text-center text-xs text-amber-950 sm:text-sm">
      <span className="font-medium">Sample demo site</span>
      <span className="mx-2 hidden sm:inline">·</span>
      <span className="hidden sm:inline">{site.disclaimer}</span>
    </div>
  );
}
