"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useId, useRef, type ReactNode } from "react";
import { sendInquiry } from "@/app/contact/actions";
import {
  contactFields,
  initialContactState,
  inquiryTypes,
  type ContactField,
} from "@/content/contact";
import styles from "./contact-form.module.css";
import { Glass } from "./glass";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendInquiry, initialContactState);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);
  // Next.js keeps visited pages in the document, so the form can be there twice.
  const id = useId();

  // Move focus to whatever needs attention after a submission.
  useEffect(() => {
    if (state.status === "invalid") {
      const first = contactFields.find((field) => state.errors[field]);
      if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    } else if (state.status !== "idle") {
      result.current?.focus();
    }
  }, [state]);

  if (state.status === "sent") {
    return (
      <Glass blur={12} className={styles.panel}>
        <div ref={result} tabIndex={-1} role="status" className="rounded-lg outline-offset-8">
          <h2>Message sent</h2>
          <p className="lead mt-4">Thank you. We will reply to the email you gave us.</p>
        </div>
      </Glass>
    );
  }

  const control = (name: ContactField) => ({
    id: `${id}-${name}`,
    name,
    defaultValue: state.values[name] ?? "",
    "aria-invalid": state.errors[name] ? true : undefined,
    "aria-describedby": state.errors[name] ? `${id}-${name}-error` : undefined,
    className: styles.control,
  });

  const field = (name: ContactField, label: string, input: ReactNode, half = true) => (
    <div className={half ? undefined : styles.full}>
      <label htmlFor={`${id}-${name}`} className={styles.label}>
        {label}
      </label>
      {input}
      {state.errors[name] && (
        <p id={`${id}-${name}-error`} className={styles.error}>
          {state.errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <Glass blur={12} className={styles.panel}>
      <form
        ref={form}
        action={action}
        noValidate
        // React clears a form after its action runs. Submitting this way keeps the
        // visitor's text if there is an error; `action` still works without JavaScript.
        onSubmit={(event) => {
          event.preventDefault();
          const data = new FormData(event.currentTarget);
          startTransition(() => action(data));
        }}
        className={styles.form}
      >
        {state.status === "failed" && (
          <div ref={result} tabIndex={-1} role="alert" className={styles.alert}>
            <p className="font-semibold">Your message was not sent.</p>
            <p className="mt-1 text-muted">
              Something went wrong on our side. Your text is still here, so please try again in a few
              minutes.
            </p>
          </div>
        )}

        {field("name", "Name", <input {...control("name")} autoComplete="name" required />)}
        {field(
          "email",
          "Email",
          <input {...control("email")} type="email" autoComplete="email" required />,
        )}
        {field(
          "company",
          "Company (optional)",
          <input {...control("company")} autoComplete="organization" />,
        )}
        {field(
          "type",
          "Inquiry type",
          <select {...control("type")} defaultValue={state.values.type || inquiryTypes[0]}>
            {inquiryTypes.map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>,
        )}
        {field("message", "Message", <textarea {...control("message")} rows={6} required />, false)}

        <div hidden>
          <label htmlFor={`${id}-website`}>Leave this field empty</label>
          <input id={`${id}-website`} name="website" tabIndex={-1} autoComplete="off" />
        </div>

        <p className={styles.note}>
          We use these details only to handle your inquiry. Read our{" "}
          <Link href="/privacy" className="text-link underline">
            Privacy Policy
          </Link>
          .
        </p>
        <button type="submit" disabled={pending} className={`btn ${styles.send}`}>
          {pending ? "Sending…" : "Send message"}
        </button>
      </form>
    </Glass>
  );
}
