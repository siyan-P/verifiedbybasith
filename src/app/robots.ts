import type { MetadataRoute } from "next";
import { indexable, site } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: indexable ? `${site.origin}/sitemap.xml` : undefined,
  };
}
