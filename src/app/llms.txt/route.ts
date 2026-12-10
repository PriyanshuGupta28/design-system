import { BLUEPRINT_CATEGORIES } from "@/blueprints/registry";

import { absoluteUrl, allComponents, blueprintSeo, TAGLINE } from "../_config/seo";
import { SITE } from "../_config/site";

/** `/llms.txt`: a plain-text map of the site for AI assistants and answer engines. */
export function GET() {
  const lines = [
    `# ${SITE.name}`,
    "",
    `> ${SITE.name} is a ${TAGLINE}: accessible React components on Base UI and Tailwind CSS, with token-based theming, TypeScript types and ${BLUEPRINT_CATEGORIES.reduce((sum, c) => sum + c.ids.length, 0)} ready-made blueprints. Free and open source.`,
    "",
    "## Components",
    ...allComponents().map(
      (item) => `- [React ${item.title}](${absoluteUrl(`/components/${item.slug}`)}): ${item.summary}`,
    ),
    "",
    "## Blueprints",
    ...BLUEPRINT_CATEGORIES.map((category) => {
      const seo = blueprintSeo(category.slug);
      return `- [React ${seo?.noun ?? category.title} examples](${absoluteUrl(`/blueprints/${category.slug}`)}): ${category.ids.length} free examples`;
    }),
    "",
    "## Install registry",
    `- Components and blueprints install from \`${absoluteUrl("/r/{name}.json")}\` (shadcn-compatible).`,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
