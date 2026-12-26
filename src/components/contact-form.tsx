"use client";

import Link from "next/link";
import { startTransition, useActionState, useEffect, useRef, type ReactNode } from "react";
import styles from "@/app/_strand/strand.module.css";
import { sendInquiry } from "@/app/contact/actions";
import {
  contactFields,
  initialContactState,
  inquiryTypes,
  type ContactField,
} from "@/content/contact";

const controlClass =
  "mt-2 block w-full rounded-2xl border-2 border-field bg-canvas px-5 py-3.5 text-base text-ink aria-invalid:border-danger";

export function ContactForm() {
  const [state, action, pending] = useActionState(sendInquiry, initialContactState);
  const form = useRef<HTMLFormElement>(null);
  const result = useRef<HTMLDivElement>(null);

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
      <div ref={result} tabIndex={-1} role="status" className="rounded-lg outline-offset-8">
        <h2>Message sent</h2>
        <p className="mt-3 text-lg text-muted">Thank you. We will reply to the email you gave us.</p>
      </div>
    );
  }

  const control = (name: ContactField) => ({
    id: name,
    name,
    defaultValue: state.values[name] ?? "",
    "aria-invalid": state.errors[name] ? true : undefined,
    "aria-describedby": state.errors[name] ? `${name}-error` : undefined,
    className: controlClass,
  });

  const field = (name: ContactField, label: string, input: ReactNode) => (
    <div>
      <label htmlFor={name} className="font-medium">
        {label}
      </label>
      {input}
      {state.errors[name] && (
        <p id={`${name}-error`} className="mt-2 text-danger">
          {state.errors[name]}
        </p>
      )}
    </div>
  );

  return (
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
      className="space-y-6"
    >
      {state.status === "failed" && (
        <div ref={result} tabIndex={-1} role="alert" className="rounded-3xl border-2 border-danger p-5">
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
      {field("message", "Message", <textarea {...control("message")} rows={6} required />)}

      <div hidden>
        <label htmlFor="website">Leave this field empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <p className="text-muted">
        We use these details only to handle your inquiry. Read our{" "}
        <Link href="/privacy" className="text-link underline">
          Privacy Policy
        </Link>
        .
      </p>
      <button type="submit" disabled={pending} className={styles.button}>
        {pending ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}
