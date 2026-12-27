import { z } from "zod";

export const inquiryTypes = [
  "General inquiry",
  "Custom project",
  "Business customer",
  "Partnership",
  "Careers",
] as const;

const singleLine = (value: string) => value.replace(/\s+/g, " ").trim();

export const contactSchema = z.object({
  name: z
    .string()
    .transform(singleLine)
    .pipe(z.string().min(1, "Enter your name.").max(100, "Use 100 characters or fewer.")),
  email: z
    .string()
    .trim()
    .max(254, "Use 254 characters or fewer.")
    .pipe(z.email("Enter a valid email address, such as name@company.com.")),
  company: z
    .string()
    .transform(singleLine)
    .pipe(z.string().max(150, "Use 150 characters or fewer.")),
  type: z.enum(inquiryTypes, "Choose an inquiry type."),
  message: z
    .string()
    .trim()
    .min(10, "Enter a message of at least 10 characters.")
    .max(5000, "Use 5,000 characters or fewer."),
});

export const contactFields = ["name", "email", "company", "type", "message"] as const;
export type ContactField = (typeof contactFields)[number];

export type ContactState = {
  status: "idle" | "invalid" | "failed" | "sent";
  values: Partial<Record<ContactField, string>>;
  errors: Partial<Record<ContactField, string>>;
};

export const initialContactState: ContactState = { status: "idle", values: {}, errors: {} };
