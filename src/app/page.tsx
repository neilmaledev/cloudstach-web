import Link from "next/link";
import { ContactForm } from "@/components/contact-form";
import { Glass } from "@/components/glass";
import { GlassMark } from "@/components/glass-mark";
import { ProductTrack } from "@/components/product-track";
import { SkySection } from "@/components/sky";
import { StepRail } from "@/components/step-rail";
import { products } from "@/content/products";
import styles from "./home.module.css";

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

/** One working day: the sky goes from sunrise at the top to night at the contact form. */
export default function HomePage() {
  return (
    <>
      <SkySection hour="sunrise" next="morning" clouds="home-hero" className={styles.hero}>
        <GlassMark scene="home" />
        <div className={styles.copy}>
          <h1>Everyday work, made simpler.</h1>
          <p className="lead">
            CloudStach is a software product company from the Philippines. We build, own and run
            software that takes the knots out of running a business.
          </p>
          <div className={styles.actions}>
            <a href="#contact" className="btn">
              Contact us
            </a>
            <Glass className="pill">
              <Link href="/products" className="btn btn-clear">
                See what we are building
              </Link>
            </Glass>
          </div>
        </div>
      </SkySection>

      <SkySection
        hour="morning"
        previous="sunrise"
        next="afternoon"
        clouds="home-make"
        className={styles.make}
      >
        <h2>We make our own products, and we look after them.</h2>
        <div>
          <p className="lead">
            We do not take on custom projects or resell other companies&rsquo; software. One team is
            responsible from first design to daily operation.
          </p>
          <p className="lead">
            Our products are offered by subscription. Customers use them, and we take care of
            hosting, updates and support.
          </p>
        </div>
      </SkySection>

      <SkySection
        hour="afternoon"
        previous="morning"
        next="sunset"
        clouds="home-how"
        className={styles.how}
      >
        <h2>How we work</h2>
        <StepRail steps={steps} />
      </SkySection>

      <SkySection
        hour="sunset"
        previous="afternoon"
        next="dusk"
        clouds="home-product"
        className={styles.product}
      >
        <ProductTrack title="Our first product is on its way." product={products[0]} />
      </SkySection>

      <SkySection
        hour="dusk"
        previous="sunset"
        next="night"
        clouds="home-values"
        className={styles.values}
      >
        <h2>What we hold to</h2>
        <dl>
          {values.map(({ term, detail }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </SkySection>

      <SkySection
        id="contact"
        hour="night"
        previous="dusk"
        clouds="home-contact"
        className={styles.contact}
      >
        <h2>Tell us what takes longer than it should.</h2>
        <ContactForm />
      </SkySection>
    </>
  );
}
