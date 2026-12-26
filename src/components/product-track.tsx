"use client";

import { useEffect, useRef } from "react";
import { productStages, type Product } from "@/content/products";
import { Glass } from "./glass";
import styles from "./product-track.module.css";

/** A product and how far along it is. The bar fills to its current stage once it is in view. */
export function ProductTrack({ title, product }: { title: string; product: Product }) {
  const current = productStages.indexOf(product.status);
  const track = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = track.current;
    if (!node) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          delete node.dataset.waiting;
          seen.disconnect();
        } else node.dataset.waiting = "";
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    seen.observe(node);
    return () => seen.disconnect();
  }, []);

  return (
    <Glass dark blur={16} className={styles.activity}>
      <div className={styles.top}>
        <h2>{title}</h2>
        <p className="lead">{product.summary}</p>
      </div>
      <div ref={track} className={styles.track} data-stage={current} aria-hidden="true">
        <div className={styles.fill} />
      </div>
      <ol className={styles.stages}>
        {productStages.map((stage, index) => (
          <li key={stage} aria-current={index === current ? "step" : undefined}>
            <h3>{stage}</h3>
            {index === current && <p>We are here today</p>}
          </li>
        ))}
      </ol>
    </Glass>
  );
}
