import type { Metadata } from "next";
import Link from "next/link";
import strand from "./_strand/strand.module.css";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className={`${strand.page} ${styles.missing}`}>
      <div className={strand.stage}>
        <div className={styles.text}>
          <h1>Page not found</h1>
          <p>The page may have moved, or the address may be wrong.</p>
          <Link href="/" className={strand.button}>
            Go to the homepage
          </Link>
        </div>
        <div className={`${strand.piece} ${styles.gap}`} aria-hidden="true" />
      </div>
    </div>
  );
}
