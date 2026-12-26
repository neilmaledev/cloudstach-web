"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { navigation } from "@/content/site";
import { skyFor } from "@/content/skies";
import { useDroplet } from "@/lib/use-droplet";
import { Glass } from "./glass";
import { Logo } from "./logo";
import styles from "./site-header.module.css";
import { ThemeToggle } from "./theme-toggle";

const icons: Record<string, ReactNode> = {
  "/": <path d="M4 11 12 4l8 7v7.5a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5Z" />,
  "/about": (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20c.8-3.6 3.7-5.5 7.5-5.5s6.7 1.9 7.5 5.5" />
    </>
  ),
  "/products": (
    <path d="m12 3.5 8.5 4.5-8.5 4.5L3.5 8ZM3.5 12.5 12 17l8.5-4.5M3.5 16.5 12 21l8.5-4.5" />
  ),
  "/contact": (
    <path d="M5.5 4.5h13A1.5 1.5 0 0 1 20 6v9a1.5 1.5 0 0 1-1.5 1.5H11L6.5 20v-3.5h-1A1.5 1.5 0 0 1 4 15V6a1.5 1.5 0 0 1 1.5-1.5Z" />
  ),
};

/** Whether the header is over a dark part of the page, checked as the page scrolls. */
function useOnDark(pathname: string) {
  const [seen, setSeen] = useState({ pathname: "", dark: false });

  useEffect(() => {
    const check = () => {
      // Pages kept from earlier visits have no height, so they never match.
      const dark = [...document.querySelectorAll("main [data-dark], footer[data-dark]")].some(
        (area) => {
          const { top, bottom } = area.getBoundingClientRect();
          return top <= 52 && bottom > 52;
        },
      );
      setSeen((old) => (old.pathname === pathname && old.dark === dark ? old : { pathname, dark }));
    };
    const first = requestAnimationFrame(check);
    addEventListener("scroll", check, { passive: true });
    addEventListener("resize", check);
    return () => {
      cancelAnimationFrame(first);
      removeEventListener("scroll", check);
      removeEventListener("resize", check);
    };
  }, [pathname]);

  return seen.pathname === pathname ? seen.dark : Boolean(skyFor(pathname).opensDark);
}

export function SiteHeader() {
  const pathname = usePathname();
  const onDark = useOnDark(pathname);
  const links = useRef<HTMLElement>(null);
  const tabs = useRef<HTMLElement>(null);
  useDroplet(links, pathname);
  useDroplet(tabs, pathname);
  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header>
      <div className={`${styles.bar} ${onDark ? "night" : ""}`}>
        <Glass className="pill">
          <Link href="/" aria-label="CloudStach home" className={styles.brand}>
            <Logo onDark={onDark} />
          </Link>
        </Glass>
        <Glass className={`pill ${styles.wide}`}>
          <nav ref={links} aria-label="Main" className={styles.links}>
            <span className="drop" />
            {navigation.map(({ href, label }) => (
              <Link key={href} href={href} data-stop="" aria-current={current(href)}>
                {label}
              </Link>
            ))}
          </nav>
        </Glass>
        <Glass className="pill">
          <ThemeToggle />
        </Glass>
      </div>

      <Glass dark className={`pill ${styles.tabs}`}>
        <nav ref={tabs} aria-label="Main">
          <span className="drop" />
          {[{ href: "/", label: "Home" }, ...navigation].map(({ href, label }) => (
            <Link key={href} href={href} data-stop="" aria-current={current(href)}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                {icons[href]}
              </svg>
              {label}
            </Link>
          ))}
        </nav>
      </Glass>
    </header>
  );
}
