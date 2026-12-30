import type { Hour } from "@/components/sky";

/** The sky at the two ends of each page, which the header and footer continue. */
const pages: Record<string, { last: Hour; footer: Hour }> = {
  "/": { last: "night", footer: "night" },
  "/about": { last: "afternoon", footer: "late" },
  "/products": { last: "afternoon", footer: "late" },
  "/contact": { last: "dawn", footer: "late" },
  "/privacy": { last: "haze", footer: "haze" },
  "/privacy/facebook-app": { last: "haze", footer: "haze" },
  "/terms": { last: "haze", footer: "haze" },
};

/** Any other address is the "Page not found" page. */
export const skyFor = (pathname: string) =>
  pages[pathname] ?? { last: "morning", footer: "morning" };
