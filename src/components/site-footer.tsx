import Link from "next/link";
import { legalNavigation, navigation, site } from "@/content/site";

export function SiteFooter() {
  return (
    <footer className="bg-(--footer) text-(--footer-ink) [--focus:var(--footer-ink)]">
      <div className="px-(--edge) flex flex-col gap-8 py-12 md:flex-row md:items-center md:justify-between md:py-16">
        <p className="font-display text-2xl font-semibold tracking-tight">
          {site.name}, Philippines
        </p>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-7">
          {[...navigation, ...legalNavigation].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="flex min-h-11 items-center underline-offset-4 hover:underline"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  );
}
