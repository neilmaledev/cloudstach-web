"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef, useState } from "react";
import { navigation } from "@/content/site";
import { Logo } from "./logo";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  const links = navigation.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      onClick={close}
      aria-current={pathname === href ? "page" : undefined}
      className="flex min-h-11 items-center rounded-full font-medium hover:bg-surface aria-[current=page]:bg-brand aria-[current=page]:text-white max-md:-mx-4 max-md:min-h-14 max-md:px-4 max-md:font-display max-md:text-4xl max-md:font-semibold max-md:tracking-tight md:px-5"
    >
      {label}
    </Link>
  ));

  return (
    <header
      className="sticky top-0 z-10 bg-canvas"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          close();
          menuButton.current?.focus();
        }
      }}
    >
      <div className="flex h-18 items-center justify-between px-[min(var(--edge),2rem)] md:h-20 lg:px-(--edge)">
        <Link href="/" onClick={close} aria-label="CloudStach home" className="-ml-1.5">
          <Logo />
        </Link>
        <div className="flex items-center gap-1 md:gap-3">
          <nav aria-label="Main" className="hidden gap-1 md:flex">
            {links}
          </nav>
          <ThemeToggle />
          <button
            ref={menuButton}
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
            className="min-h-11 cursor-pointer rounded-full bg-surface px-5 font-medium md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav
        id="mobile-menu"
        aria-label="Mobile"
        hidden={!open}
        className="space-y-1 px-5 pt-3 pb-8 sm:px-8 md:hidden"
      >
        {links}
      </nav>
    </header>
  );
}
