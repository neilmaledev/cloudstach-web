import type { Metadata } from "next";
import { ClosingCall } from "@/components/closing-call";
import { Glass } from "@/components/glass";
import { GlassMark } from "@/components/glass-mark";
import { PageHero } from "@/components/page-hero";
import { SkySection } from "@/components/sky";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About",
  description:
    "CloudStach is a Philippine software company that takes on custom projects and builds its own products.",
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
    detail: "We answer for the quality of what we build, whether we run it or hand it over to you.",
  },
  { term: "Think long term", detail: "We make choices we can support for years." },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        hour="noon"
        next="morning"
        clouds="about-hero"
        title="A software company from the Philippines."
        lead="We work with businesses to turn their ideas into working software, and we build products of our own."
      >
        <GlassMark scene="about" />
      </PageHero>

      <SkySection
        hour="morning"
        previous="noon"
        next="noon"
        clouds="about-purpose"
        className={styles.purpose}
      >
        <Glass bezel={44} bend={90} className={styles.mission}>
          <h2>Our mission</h2>
          <p>Build dependable software that makes everyday business work simpler.</p>
        </Glass>
        <Glass bezel={44} bend={90} blur={9} className={styles.vision}>
          <h2>Our vision</h2>
          <p>
            To be a Philippine software company whose products organizations at home and abroad rely
            on every day.
          </p>
        </Glass>
      </SkySection>

      <SkySection
        hour="noon"
        previous="morning"
        next="afternoon"
        clouds="about-values"
        className={styles.values}
      >
        <h2>What we value</h2>
        <dl className={styles.chain}>
          {values.map(({ term, detail }) => (
            <Glass key={term} bezel={46} bend={90} blur={4} className={styles.link}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </Glass>
          ))}
        </dl>
      </SkySection>

      <ClosingCall previous="noon" clouds="about-join" title="Interested in working with us?">
        Tell us who you are and what you have in mind.
      </ClosingCall>
    </>
  );
}
