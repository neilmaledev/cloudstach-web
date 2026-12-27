const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "CloudStach",
  description:
    "CloudStach is a software company from the Philippines. We take on custom projects and build our own software products for modern businesses.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (vercelHost ? `https://${vercelHost}` : "http://localhost:3000"),
  /** Shown publicly only when set. */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || null,
  /** Update when the Privacy Policy or Terms change. */
  legalUpdated: "December 26, 2026",
};

export const navigation = [
  { href: "/about", label: "About" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
] as const;

export const legalNavigation = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
] as const;
