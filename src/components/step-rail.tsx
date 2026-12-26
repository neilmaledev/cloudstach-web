"use client";

import { useRef } from "react";
import { useDroplet } from "@/lib/use-droplet";
import { Glass } from "./glass";
import styles from "./step-rail.module.css";

export function StepRail({ steps }: { steps: { term: string; detail: string }[] }) {
  const rail = useRef<HTMLDivElement>(null);
  useDroplet(rail, steps);
  return (
    <div ref={rail} className={styles.rail}>
      <Glass bezel={44} bend={80} blur={4} className={styles.tube} />
      <span className={`drop ${styles.drop}`} />
      <ol className={styles.steps}>
        {steps.map(({ term, detail }, index) => (
          <li key={term}>
            <h3 data-stop="" data-on={index === 0 ? "" : undefined}>
              <span aria-hidden="true">{index + 1}</span>
              {term}
            </h3>
            <p>{detail}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
