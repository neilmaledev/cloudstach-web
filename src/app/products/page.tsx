import type { Metadata } from "next";
import Link from "next/link";
import { ProductTrack } from "@/components/product-track";
import { products } from "@/content/products";
import strand from "../_strand/strand.module.css";
import styles from "./products.module.css";

export const metadata: Metadata = {
  title: "Products",
  description: "What CloudStach is building, and what to expect from our software products.",
};

const aims = [
  {
    term: "Easy to start",
    detail: "People should be able to learn the basics without a long training course.",
  },
  {
    term: "Clear pricing",
    detail: "Customers should know what they will pay, and why, before they commit.",
  },
  {
    term: "Careful with data",
    detail: "Privacy and security are part of the design from the beginning.",
  },
];

export default function ProductsPage() {
  return (
    <div className={`${strand.page} ${styles.products}`}>
      <div className={strand.stage}>
        <section className={styles.intro}>
          <div className={styles.introText}>
            <h1 className={styles.title}>Products we build, own and operate.</h1>
            <p className={styles.lead}>
              Our first product is in development. This page will always show what is available and
              what is still being built.
            </p>
          </div>
          <div className={`${strand.piece} ${styles.coil}`} aria-hidden="true" />
        </section>
      </div>

      {products.map((product) => (
        <ProductTrack key={product.name} title={product.name} product={product} />
      ))}

      <div className={strand.stage}>
        <section className={`${strand.columns} ${styles.aims}`}>
          <h2>What we aim for</h2>
          <dl>
            {aims.map(({ term, detail }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className={styles.shape}>
        <div className={strand.stage}>
          <div className={styles.shapeText}>
            <h2>Help shape what we build.</h2>
            <div>
              <p>
                If you run a business, tell us which part of your work takes more time than it
                should.
              </p>
              <Link href="/contact" className={strand.button}>
                Contact us
              </Link>
            </div>
          </div>
          <div className={`${strand.piece} ${styles.wave}`} aria-hidden="true" />
        </div>
      </section>
    </div>
  );
}
