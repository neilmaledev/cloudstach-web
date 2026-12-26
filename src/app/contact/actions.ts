"use server";

import { Resend } from "resend";
import {
  contactFields,
  contactSchema,
  type ContactField,
  type ContactState,
} from "@/content/contact";

export async function sendInquiry(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const read = (key: string) => {
    const value = formData.get(key);
    return typeof value === "string" ? value : "";
  };

  // People never see this field. Report success so bots do not adapt.
  if (read("website")) return { status: "sent", values: {}, errors: {} };

  const values = Object.fromEntries(
    contactFields.map((field) => [field, read(field)]),
  ) as Record<ContactField, string>;

  const parsed = contactSchema.safeParse(values);
  if (!parsed.success) {
    const errors: ContactState["errors"] = {};
    for (const issue of parsed.error.issues) {
      const field = issue.path[0] as ContactField;
      errors[field] ??= issue.message;
    }
    return { status: "invalid", values, errors };
  }

  const { RESEND_API_KEY, CONTACT_FROM_EMAIL, CONTACT_TO_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_FROM_EMAIL || !CONTACT_TO_EMAIL) {
    console.error("Contact form: email settings are missing. See .env.example.");
    return { status: "failed", values, errors: {} };
  }

  const { name, email, company, type, message } = parsed.data;

  try {
    const { error } = await new Resend(RESEND_API_KEY).emails.send({
      from: CONTACT_FROM_EMAIL,
      to: CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `${type} from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company || "Not given"}`,
        `Inquiry type: ${type}`,
        "",
        message,
      ].join("\n"),
    });
    if (error) {
      // Log the error type only, never what the visitor wrote.
      console.error("Contact form: Resend rejected the email:", error.name);
      return { status: "failed", values, errors: {} };
    }
  } catch {
    console.error("Contact form: could not reach Resend.");
    return { status: "failed", values, errors: {} };
  }

  return { status: "sent", values: {}, errors: {} };
}
