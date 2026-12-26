import type { Metadata } from "next";
import Link from "next/link";
import strand from "../_strand/strand.module.css";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "CloudStach is a Philippine technology product company that builds, owns and operates its own software.",
};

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

export default function AboutPage() {
  return (
    <div className={`${strand.page} ${styles.about}`}>
      <div className={strand.stage}>
        <section className={styles.intro}>
          <h1 className={styles.title}>A product company from the Philippines.</h1>
          <p className={styles.lead}>
            CloudStach was started to build dependable software and stand behind it for the long
            term.
          </p>
        </section>

        <div className={styles.purpose}>
          <div className={`${strand.piece} ${styles.rope}`} aria-hidden="true" />
          <section>
            <h2 className={styles.label}>Our mission</h2>
            <p className={styles.mission}>
              Build dependable software that makes everyday business work simpler.
            </p>
          </section>
          <section>
            <h2 className={styles.label}>Our vision</h2>
            <p className={styles.vision}>
              To be a Philippine software company whose products organizations at home and abroad
              rely on every day.
            </p>
          </section>
        </div>

        <section className={strand.columns}>
          <h2>What we value</h2>
          <dl>
            {values.map(({ term, detail }) => (
              <div key={term}>
                <dt>{term}</dt>
                <dd>{detail}</dd>
              </div>
            ))}
          </dl>
        </section>
      </div>

      <section className={styles.join}>
        <div className={`${strand.stage} ${styles.joinInner}`}>
          <h2>Interested in working with us?</h2>
          <p>Tell us who you are and what you have in mind.</p>
          <Link href="/contact" className={strand.button}>
            Contact us
          </Link>
          <div className={`${strand.piece} ${styles.ends}`} aria-hidden="true" />
        </div>
      </section>
    </div>
  );
}
