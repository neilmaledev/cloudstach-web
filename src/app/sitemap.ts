import type { MetadataRoute } from "next";
import { legalNavigation, navigation, site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...[...navigation, ...legalNavigation].map(({ href }) => href)].map((path) => ({
    url: new URL(path, site.url).toString(),
  }));
}
