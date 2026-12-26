import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { ProductTrack } from "@/components/product-track";
import { products } from "@/content/products";
import styles from "./_strand/strand.module.css";

const steps = [
  {
    term: "Start with the work",
    detail: "We learn how people do the job today before we design anything.",
  },
  {
    term: "Build what is needed",
    detail: "We solve one important problem well, then add to it based on use.",
  },
  {
    term: "Stay responsible",
    detail: "We run what we release. When something needs fixing, we fix it.",
  },
];

const values = [
  {
    term: "Useful before impressive",
    detail: "We build what customers need to do their work, and leave out the rest.",
  },
  {
    term: "Earn trust with evidence",
    detail: "We say what is true today. When something is a plan, we call it a plan.",
  },
  {
    term: "Protect what we are given",
    detail: "We collect only the data we need and guard it carefully.",
  },
  {
    term: "Own the outcome",
    detail: "We run what we build, and we answer for it when it fails.",
  },
  { term: "Think long term", detail: "We make choices we can support for years." },
];

/**
 * A knot at the top comes undone as the page goes on. The strand is drawn in
 * pieces joined by straight runs, so it follows the text whatever its length.
 */
export default function HomePage() {
  return (
    <div className={styles.page}>
      <div className={styles.stage}>
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <h1>Everyday work, made simpler.</h1>
            <p>
              CloudStach is a software product company from the Philippines. We build, own and run
              software that takes the knots out of running a business.
            </p>
            <div className={styles.actions}>
              <a href="#contact" className={styles.button}>
                Contact us
              </a>
              <Link href="/products" className={styles.link}>
                See what we are building
              </Link>
            </div>
          </div>
          <div className={styles.knot} aria-hidden="true" />
        </section>

        <section className={styles.make}>
          <h2>We make our own products, and we look after them.</h2>
          <div className={styles.makeText}>
            <p>
              We do not take on custom projects or resell other companies&rsquo; software. One team
              is responsible from first design to daily operation.
            </p>
            <p>
              Our products are offered by subscription. Customers use them, and we take care of
              hosting, updates and support.
            </p>
          </div>
        </section>

        <section className={styles.how}>
          <div className={styles.run} aria-hidden="true" />
          <div className={styles.howTitle}>
            <h2>How we work</h2>
          </div>
          <ol className={styles.steps}>
            {steps.map(({ term, detail }) => (
              <li key={term}>
                <h3>{term}</h3>
                <p>{detail}</p>
              </li>
            ))}
          </ol>
        </section>
      </div>

      <ProductTrack title="Our first product is on its way." product={products[0]} />

      <div className={styles.stage}>
        <section className={styles.values}>
          <h2>What we hold to</h2>
          <dl>
            {values.map(({ term, detail }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section id="contact" className={styles.contact}>
          <div>
            <div className={styles.mark} aria-hidden="true" />
            <h2>Tell us what takes longer than it should.</h2>
          </div>
          <div className={styles.card}>
            <ContactForm />
          </div>
        </section>
      </div>
    </div>
  );
}
