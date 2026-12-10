import type { MetadataRoute } from "next";

import { absoluteUrl } from "./_config/seo";
import { SITE_URL } from "./_config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/r/"] }],
    sitemap: absoluteUrl("/sitemap.xml"),
    host: SITE_URL,
  };
}
