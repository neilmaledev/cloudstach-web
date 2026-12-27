import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { GlassMark } from "@/components/glass-mark";
import { SkySection } from "@/components/sky";
import { site } from "@/content/site";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with CloudStach about a custom project, our products, partnerships or general questions.",
};

export default function ContactPage() {
  return (
    <SkySection hour="blue" next="night" clouds="contact" className={styles.contact}>
      <GlassMark scene="contact" />
      <div className={styles.intro}>
        <h1>Contact us</h1>
        <p className="lead">
          Tell us about a project you have in mind, a problem in your business, a partnership idea
          or a question about CloudStach. We will reply by email.
        </p>
        {site.email && (
          <p className="lead">
            You can also write to{" "}
            <a href={`mailto:${site.email}`} className="underline underline-offset-4">
              {site.email}
            </a>
          </p>
        )}
      </div>
      <ContactForm />
    </SkySection>
  );
}
