import { BLUEPRINT_CATEGORIES } from "@/blueprints/registry";

import { absoluteUrl, allComponents, blueprintSeo, TAGLINE } from "../_config/seo";
import { SITE, SITE_URL } from "../_config/site";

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
    "## Foundations",
    `- [Colours](${absoluteUrl("/docs/colors")}): the full Tailwind CSS palette with classes, hex and OKLCH, and the colour roles components use`,
    `- [Typography](${absoluteUrl("/docs/typography")}): Tailwind CSS type classes and ready-made text styles`,
    "",
    "## Blueprints",
    ...BLUEPRINT_CATEGORIES.map((category) => {
      const seo = blueprintSeo(category.slug);
      return `- [React ${seo?.noun ?? category.title} examples](${absoluteUrl(`/blueprints/${category.slug}`)}): ${category.ids.length} free examples`;
    }),
    "",
    "## Install registry",
    `- Components and blueprints install from \`${SITE_URL}/r/{name}.json\` (shadcn-compatible). Index: ${absoluteUrl("/r/registry.json")}`,
    "",
    "## For coding agents",
    `- MCP server (Streamable HTTP, no sign-in): ${absoluteUrl("/mcp")}. Setup: ${absoluteUrl("/docs/mcp")}`,
    `- Agent skill: \`npx shadcn@latest add ${absoluteUrl("/r/skill.json")}\` (Claude Code), \`/r/skill-agents.json\` (Codex, Cursor, VS Code). About: ${absoluteUrl("/docs/skill")}`,
    `- Any component's docs as Markdown: \`${SITE_URL}/docs/{name}.md\``,
    "",
  ];
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "public, max-age=3600" },
  });
}
