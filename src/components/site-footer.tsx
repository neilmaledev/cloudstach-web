"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { skyFor } from "@/content/skies";
import { legalNavigation, navigation, site } from "@/content/site";
import { isDark, SkyBackdrop } from "./sky";

export function SiteFooter() {
  const { last, footer } = skyFor(usePathname());
  return (
    <footer
      data-dark={isDark(footer) || undefined}
      className={`relative ${isDark(footer) ? "night" : ""}`}
    >
      <SkyBackdrop hour={footer} previous={last} />
      <div className="flex flex-col gap-4 px-(--pad) pt-14 pb-32 text-base md:flex-row md:flex-wrap md:items-center md:justify-between md:gap-8 md:pb-12">
        <p className="text-[22px] font-semibold tracking-[-0.03em]">{site.name}, Philippines</p>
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
