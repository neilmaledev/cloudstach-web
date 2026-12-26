import type { ReactNode } from "react";
import type { CloudName } from "@/art/clouds";
import styles from "./page-hero.module.css";
import { SkySection, type Hour } from "./sky";

/** The opening of an inner page. Children are drawn behind the text. */
export function PageHero({
  title,
  lead,
  children,
  ...sky
}: {
  title: string;
  lead: string;
  hour: Hour;
  next: Hour;
  clouds: CloudName;
  children: ReactNode;
}) {
  return (
    <SkySection {...sky} className={styles.hero}>
      {children}
      <div className={styles.copy}>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
      </div>
    </SkySection>
  );
}
