"use client";

import { useEffect, useRef, useState } from "react";
import { useDroplet } from "@/lib/use-droplet";
import { Glass } from "./glass";
import styles from "./legal-page.module.css";

/** Links to each part of a legal page, marking the one being read. */
export function LegalContents({ headings }: { headings: { id: string; label: string }[] }) {
  const [reading, setReading] = useState(headings[0]?.id);
  const list = useRef<HTMLElement>(null);
  useDroplet(list, reading);

  useEffect(() => {
    const check = () => {
      const passed = headings.filter(
        ({ id }) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 200,
      );
      const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 4;
      const now = atEnd ? headings.at(-1) : (passed.at(-1) ?? headings[0]);
      if (now) setReading(now.id);
    };
    addEventListener("scroll", check, { passive: true });
    return () => removeEventListener("scroll", check);
  }, [headings]);

  return (
    <Glass className={styles.contents}>
      <nav ref={list} aria-label="On this page">
        <span className="drop" />
        {headings.map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            data-stop=""
            aria-current={id === reading ? "location" : undefined}
          >
            {label}
          </a>
        ))}
      </nav>
    </Glass>
  );
}
