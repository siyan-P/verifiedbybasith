import type { MetadataRoute } from "next";
import { indexable, site } from "@/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!indexable || !site.origin) return [];
  return [
    { url: site.origin },
    ...(site.privacyNotice ? [{ url: `${site.origin}/privacy` }] : []),
  ];
}
