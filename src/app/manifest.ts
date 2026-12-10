import type { MetadataRoute } from "next";

import { SITE } from "./_config/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE.name}: React design system`,
    short_name: SITE.name,
    description: SITE.description,
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0b",
    theme_color: "#0a0a0b",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" }],
  };
}
