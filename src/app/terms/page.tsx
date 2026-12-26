import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms that apply when you use the CloudStach website.",
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of Use" updated={site.legalUpdated}>
      <p>
        These terms apply to this website. Our software products will have their own terms when they
        become available.
      </p>

      <h2>Using this website</h2>
      <p>
        You may use this website for lawful purposes. Do not try to disrupt it, gain unauthorized
        access to it, or send harmful, misleading or automated messages through it.
      </p>

      <h2>Information on this website</h2>
      <p>
        This website gives general information about CloudStach. Descriptions of products in
        development reflect current plans, which may change. Nothing here is an offer or a promise
        that a product will be released.
      </p>

      <h2>Our content</h2>
      <p>
        The CloudStach name, logo, text and design belong to CloudStach or are used with permission.
        You may link to this website and quote short parts with credit. Ask us before any other use.
      </p>

      <h2>Messages you send</h2>
      <p>
        Please do not send confidential information through the contact form. Contacting us does not
        create a contract or business relationship. Our{" "}
        <Link href="/privacy">Privacy Policy</Link> explains how we handle personal information.
      </p>

      <h2>Links to other websites</h2>
      <p>We are not responsible for websites we link to but do not control.</p>

      <h2>Liability</h2>
      <p>
        We provide this website as it is and cannot promise it will always be available or free of
        errors. To the extent the law allows, we are not liable for losses from relying on it.
        Nothing in these terms limits rights or liability that the law does not allow us to limit.
      </p>

      <h2>Governing law</h2>
      <p>The laws of the Philippines apply to these terms.</p>

      <h2>Questions and changes</h2>
      <p>
        We will post changes on this page and update the date at the top. For questions,{" "}
        <Link href="/contact">contact us</Link>.
      </p>
    </LegalPage>
  );
}
