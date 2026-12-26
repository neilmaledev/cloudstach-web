import type { ReactNode } from "react";
import strand from "@/app/_strand/strand.module.css";
import styles from "./legal-page.module.css";

export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: ReactNode;
}) {
  return (
    <div className={`${strand.page} ${styles.legal}`}>
      <div className={`${strand.stage} ${styles.layout}`}>
        <h1>{title}</h1>
        <p className={styles.updated}>Last updated {updated}</p>
        <div className={styles.text}>{children}</div>
      </div>
    </div>
  );
}
