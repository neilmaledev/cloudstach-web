import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { site } from "@/content/site";
import strand from "../_strand/strand.module.css";
import styles from "./contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with CloudStach about our products, partnerships or general questions.",
};

export default function ContactPage() {
  return (
    <div className={`${strand.page} ${styles.contactPage}`}>
      <div className={`${strand.stage} ${styles.layout}`}>
        <div>
          <div className={styles.intro}>
            <h1>Contact us</h1>
            <p>
              Tell us about your business, a partnership idea or a question about CloudStach. We
              will reply by email.
            </p>
            {site.email && (
              <p>
                You can also write to <a href={`mailto:${site.email}`}>{site.email}</a>
              </p>
            )}
          </div>
          <div className={`${strand.piece} ${styles.line}`} aria-hidden="true" />
        </div>
        <div className={`${strand.card} ${styles.form}`}>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
