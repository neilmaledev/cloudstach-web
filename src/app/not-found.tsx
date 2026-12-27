import type { Metadata } from "next";
import Link from "next/link";
import { GlassMark } from "@/components/glass-mark";
import { SkySection } from "@/components/sky";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <SkySection hour="morning" clouds="missing" className={styles.missing}>
      <GlassMark scene="missing" />
      <h1>Page not found</h1>
      <p className="lead">The page may have moved, or the address may be wrong.</p>
      <Link href="/" className="btn">
        Go to the homepage
      </Link>
    </SkySection>
  );
}
