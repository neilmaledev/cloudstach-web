import styles from "@/app/_strand/strand.module.css";
import { productStages, type Product } from "@/content/products";

/** A product and how far along it is. The strand stops at its current stage. */
export function ProductTrack({ title, product }: { title: string; product: Product }) {
  const current = productStages.indexOf(product.status);
  return (
    <section className={styles.product}>
      <div className={`${styles.stage} ${styles.track}`}>
        <div className={styles.productIntro}>
          <h2>{title}</h2>
          <p>{product.summary}</p>
        </div>
        <div className={styles.groove} data-stage={current} aria-hidden="true" />
        <ol className={styles.stages}>
          {productStages.map((stage, index) => (
            <li
              key={stage}
              data-reached={index < current || undefined}
              aria-current={index === current ? "step" : undefined}
            >
              <h3>{stage}</h3>
              {index === current && <p>We are here today</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
