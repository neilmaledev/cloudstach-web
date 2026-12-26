import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What personal information the CloudStach website collects and how we use it.",
};

export default function PrivacyPage() {
  const contact = site.email ? (
    <a href={`mailto:${site.email}`}>{site.email}</a>
  ) : (
    <Link href="/contact">our contact form</Link>
  );

  return (
    <LegalPage title="Privacy Policy" updated={site.legalUpdated}>
      <p>
        This policy explains how CloudStach handles personal information collected through this
        website. We follow the Philippine Data Privacy Act of 2012 (Republic Act No. 10173).
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          <strong>What you send us:</strong> your name, email address, company if you give it,
          inquiry type and message.
        </li>
        <li>
          <strong>Technical data:</strong> our hosting provider processes your IP address, browser
          details and requested pages to deliver and protect the site.
        </li>
        <li>
          <strong>Your theme choice:</strong> if you switch between light and dark mode, the choice
          is saved in your own browser. It is not sent to us.
        </li>
      </ul>
      <p>
        We do not use advertising or analytics cookies. Please do not send sensitive personal
        information through the contact form.
      </p>

      <h2>Why we use it</h2>
      <p>
        We use what you send us to read, answer and follow up on your inquiry. We use technical data
        to keep the site working and secure. We do not sell personal information or add you to a
        marketing list because you contacted us.
      </p>

      <h2>Who processes it for us</h2>
      <ul>
        <li>Vercel hosts this website.</li>
        <li>Resend delivers contact form messages to our email inbox.</li>
        <li>Our email provider stores the messages we receive.</li>
      </ul>
      <p>
        These providers may process information outside the Philippines. We may also disclose
        information when the law requires it.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep inquiries for as long as we need them to respond and to manage any relationship that
        follows, or as long as the law requires. We then delete them. You can ask us to delete yours
        sooner.
      </p>

      <h2>Your rights</h2>
      <p>
        You may ask to know what information we hold about you, get a copy, correct it, object to
        its use, or have it blocked or removed. You may also claim damages where the law allows, and
        file a complaint with the National Privacy Commission.
      </p>

      <h2>Contact</h2>
      <p>For privacy questions or requests, reach us through {contact}.</p>

      <h2>Changes</h2>
      <p>We will post any changes on this page and update the date at the top.</p>
    </LegalPage>
  );
}
