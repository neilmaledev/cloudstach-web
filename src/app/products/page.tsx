import type { Metadata } from "next";
import { ClosingCall } from "@/components/closing-call";
import { GlassMark } from "@/components/glass-mark";
import { PageHero } from "@/components/page-hero";
import { ProductTrack } from "@/components/product-track";
import { SkySection } from "@/components/sky";
import { products } from "@/content/products";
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
    <>
      <PageHero
        hour="dawn"
        next="sunrise"
        clouds="products-hero"
        title="Products we build, own and operate."
        lead="Our first product is in development. This page will always show what is available and what is still being built."
      >
        {/* The logo's second hook is only partly formed while the first product is being built. */}
        <GlassMark scene="products" />
      </PageHero>

      <SkySection
        hour="sunrise"
        previous="dawn"
        next="morning"
        clouds="products-list"
        className={styles.list}
      >
        {products.map((product) => (
          <ProductTrack key={product.name} title={product.name} product={product} />
        ))}
      </SkySection>

      <SkySection
        hour="morning"
        previous="sunrise"
        next="afternoon"
        clouds="products-aims"
        className={styles.aims}
      >
        <h2>What we aim for</h2>
        <dl>
          {aims.map(({ term, detail }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      </SkySection>

      <ClosingCall previous="morning" clouds="products-join" title="Help shape what we build.">
        If you run a business, tell us which part of your work takes more time than it should.
      </ClosingCall>
    </>
  );
}
