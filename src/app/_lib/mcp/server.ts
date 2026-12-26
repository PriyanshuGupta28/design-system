import { McpServer } from "@modelcontextprotocol/server";
import { z } from "zod";

import { BLUEPRINT_CATEGORIES } from "@/blueprints/registry";

import { COMPONENT_SECTIONS } from "../../_config/docs-navigation";
import { absoluteUrl, allComponents, TAGLINE } from "../../_config/seo";
import { SITE, SITE_URL } from "../../_config/site";
import type { RegistryItem } from "../registry";
import { searchBlueprints, searchComponents, type SearchHit } from "./search";
import { fetchComponentDocs, fetchRegistryIndex, fetchRegistryItem } from "./site-files";
import { MCP_TOOLS } from "./tools";

const INSTRUCTIONS = `${SITE.name} is a ${TAGLINE}. Components are source files installed into the project, built on Base UI and Tailwind CSS v4.

Before you write UI with it: search for what you need, then read get_component for every component you use. Its parts and props differ from Radix and shadcn (render, not asChild).
New project: get_guide "setup". Composing: get_guide "composition". Colours, radius, dark mode: get_guide "theming".
Style with tokens first: they follow light, dark and the user's theme. Tailwind's own colours (bg-blue-500) work too, but stay fixed; use one only for a colour no token covers.`;

const TOKEN_FILES = ["colors", "palette", "radius", "shadow", "motion", "typography", "layout", "effects"] as const;
const GUIDES = {
  overview: "SKILL.md",
  setup: "references/setup.md",
  composition: "references/composition.md",
  theming: "references/theming.md",
} as const;
const CATEGORY_SLUGS = BLUEPRINT_CATEGORIES.map((category) => category.slug);

/** Every tool only reads this site's public files. */
const READ_ONLY = { readOnlyHint: true, idempotentHint: true, openWorldHint: false } as const;

const reply = (text: string) => ({ content: [{ type: "text" as const, text }] });
const problem = (text: string) => ({ ...reply(text), isError: true });

const fence = (code: string, language: string) => `\`\`\`${language}\n${code.trim()}\n\`\`\``;
const languageOf = (path: string) => path.split(".").pop() ?? "";
const sourceOf = (files: RegistryItem["files"]) =>
  files.map((file) => `### ${file.path}\n\n${fence(file.content, languageOf(file.path))}`).join("\n\n");

/** The install command, and the barrel lines the registry does not write. */
function installSteps(name: string, components: readonly string[]): string {
  return [
    "## Install",
    "Skip this if the files are already in the project: the team may have edited them.",
    fence(`npx shadcn@latest add ${SITE_URL}/r/${name}.json`, "bash"),
    ...(components.length
      ? [
          "Then make sure `src/components/index.ts` has these lines, so imports from `@/components` work:",
          fence(components.map((component) => `export * from "./primitives/${component}";`).join("\n"), "ts"),
        ]
      : []),
  ].join("\n\n");
}

/** `.../r/button.json` -> `button`, without the foundation every item needs. */
const componentsIn = (item: RegistryItem) =>
  item.registryDependencies
    .map((url) => url.split("/").pop()?.replace(/\.json$/, "") ?? "")
    .filter((name) => name && name !== "foundation");

/**
 * Colour utilities that only exist on this site: the gallery's shadcn names
 * (`styles/blueprints.css`) are not part of an install.
 */
const GALLERY_COLOUR =
  /\b(?:bg|text|border|ring|fill|stroke|from|to|via|outline|divide|shadow|decoration|caret)-((?:accent|destructive|popover|card)(?:-foreground)?)(?![\w-])/g;

function galleryColours(item: RegistryItem): string {
  const lines = item.files.flatMap((file) => {
    const names = [...new Set([...file.content.matchAll(GALLERY_COLOUR)].map((match) => match[1]))];
    return names.length ? `- \`${file.path}\`: ${names.join(", ")}` : [];
  });
  if (!lines.length) return "";
  return [
    "## Colours to replace",
    'These names are not in an installed project, so their classes do nothing. Replace them with tokens (get_guide "composition" has the table).',
    lines.join("\n"),
  ].join("\n\n");
}

/** Utility names by kind, read from the theme bridge so they cannot drift from it. */
function tokenSummary(foundation: RegistryItem): string {
  const theme = foundation.files.find((file) => file.path === "src/styles/theme.css")?.content ?? "";
  const names = (prefix: string) =>
    [...theme.matchAll(new RegExp(`^\\s*--${prefix}-([a-z][\\w-]*):`, "gm"))].map((match) => match[1]).join(", ");
  return [
    `# ${SITE.name} tokens`,
    "Spacing, font sizes and breakpoints are Tailwind's defaults, and its colour palette (bg-teal-600) works as well. Everything else is one of these:",
    [
      `- Colours (bg-*, text-*, border-*, ring-*, fill-*): ${names("color")}`,
      `- Radius (rounded-*): ${names("radius")}`,
      `- Shadow (shadow-*): ${names("shadow")}`,
      `- Font (font-*): ${names("font")}`,
      `- Easing (ease-*): ${names("ease")}`,
      "- Duration (duration-*): fast, normal, slow",
      `- Surface light (bg-*): ${names("background-image")}`,
      `- Page sizes (h-*, w-*, top-*): ${names("spacing")}`,
      `- Page widths (max-w-*): ${names("container")}`,
    ].join("\n"),
    `Text on bg-{role} uses text-{role}-foreground. For the values per theme, pass a file: ${TOKEN_FILES.join(", ")}.`,
  ].join("\n\n");
}

const hitLine = (hit: SearchHit) => `- **${hit.name}** (${hit.kind}, ${hit.group}): ${hit.summary}`;

/** A new server per request: the endpoint keeps no session. */
export function createVaneMcpServer(): McpServer {
  const server = new McpServer(
    { name: SITE.name.toLowerCase(), title: SITE.name, version: "1.0.0", websiteUrl: SITE_URL },
    { instructions: INSTRUCTIONS },
  );

  server.registerTool(
    "search",
    {
      ...MCP_TOOLS.search,
      inputSchema: z.object({
        query: z.string().max(200).default("").describe("What you are looking for, in a few words"),
        kind: z.enum(["component", "blueprint"]).optional().describe("Return only one kind"),
        category: z.enum(CATEGORY_SLUGS as [string, ...string[]]).optional().describe("Only blueprints of this category"),
        limit: z.number().int().min(1).max(50).default(12),
      }),
      annotations: READ_ONLY,
    },
    async ({ query, kind, category, limit }) => {
      if (!query.trim() && !category) return problem("Pass a query, a category, or both.");
      const components = kind === "blueprint" || category ? [] : searchComponents(query);
      const blueprints = kind === "component" ? [] : searchBlueprints((await fetchRegistryIndex()).items, query, category);
      // The sort is stable: on a tie, components come first and then blueprints in gallery order.
      const hits = [...components, ...blueprints].sort((a, b) => b.score - a.score);
      if (!hits.length) return reply(`Nothing matches "${query}". Try a broader word, or list_components.`);
      const shown = hits.slice(0, limit);
      const more = hits.length > shown.length ? `\n\n${hits.length - shown.length} more: raise limit or narrow the query.` : "";
      return reply(
        `${shown.map(hitLine).join("\n")}${more}\n\nNext: get_component for a component, get_blueprint for a blueprint.`,
      );
    },
  );

  server.registerTool(
    "list_components",
    {
      ...MCP_TOOLS.list_components,
      inputSchema: z.object({}),
      annotations: READ_ONLY,
    },
    async () => {
      const components = COMPONENT_SECTIONS.map(({ title }) => {
        const items = allComponents().filter((item) => item.group === title);
        return `## ${title}\n\n${items.map((item) => `- **${item.slug}**: ${item.summary}`).join("\n")}`;
      });
      const categories = BLUEPRINT_CATEGORIES.map((category) => `${category.slug} (${category.ids.length})`).join(", ");
      return reply([...components, `## Blueprint categories\n\n${categories}`].join("\n\n"));
    },
  );

  server.registerTool(
    "get_component",
    {
      ...MCP_TOOLS.get_component,
      inputSchema: z.object({
        name: z.string().max(60).describe('Component name, e.g. "alert-dialog"'),
        include_source: z.boolean().default(false).describe("Add the source files, for exact types or to change the component"),
      }),
      annotations: READ_ONLY,
    },
    async ({ name, include_source }) => {
      const slug = name.trim().toLowerCase().replace(/[\s_]+/g, "-");
      const [docs, item] = allComponents().some((component) => component.slug === slug)
        ? await Promise.all([fetchComponentDocs(slug), fetchRegistryItem(slug)])
        : [null, null];
      if (!docs || !item) {
        const close = searchComponents(name).sort((a, b) => b.score - a.score).slice(0, 3);
        const hint = close.length ? `Did you mean: ${close.map((hit) => hit.name).join(", ")}?` : "Use list_components to see them all.";
        return problem(`There is no component "${name}". ${hint}`);
      }
      return reply(
        [
          docs.trim(),
          installSteps(slug, [slug]),
          ...(include_source ? ["## Source", sourceOf(item.files)] : []),
          `Live examples: ${absoluteUrl(`/components/${slug}`)}`,
        ].join("\n\n"),
      );
    },
  );

  server.registerTool(
    "get_blueprint",
    {
      ...MCP_TOOLS.get_blueprint,
      inputSchema: z.object({
        id: z.string().max(60).describe('Blueprint id, e.g. "calendar-05"'),
        include_support_files: z
          .boolean()
          .default(false)
          .describe("Add the code of the helper files it imports from @/blueprints (the install brings them anyway)"),
      }),
      annotations: READ_ONLY,
    },
    async ({ id, include_support_files }) => {
      const slug = id.trim().toLowerCase();
      const category = BLUEPRINT_CATEGORIES.find((entry) => entry.ids.includes(slug));
      const item = category ? await fetchRegistryItem(slug) : null;
      if (!category || !item) return problem(`There is no blueprint "${id}". Find ids with search, e.g. category "calendar".`);

      const isMain = (file: RegistryItem["files"][number]) => file.path.endsWith(`/${slug}.tsx`);
      const support = item.files.filter((file) => !isMain(file));
      return reply(
        [
          `# ${item.title}`,
          sourceOf(item.files.filter(isMain)),
          ...(support.length
            ? [
                include_support_files
                  ? sourceOf(support)
                  : `Helper files it installs: ${support.map((file) => `\`${file.path}\``).join(", ")}`,
              ]
            : []),
          installSteps(slug, componentsIn(item)),
          ...(item.dependencies.length ? [`npm packages it adds: ${item.dependencies.join(", ")}`] : []),
          galleryColours(item),
          `Live: ${absoluteUrl(`/blueprints/${category.slug}`)}`,
        ]
          .filter(Boolean)
          .join("\n\n"),
      );
    },
  );

  server.registerTool(
    "get_tokens",
    {
      ...MCP_TOOLS.get_tokens,
      inputSchema: z.object({ file: z.enum(TOKEN_FILES).optional().describe("Leave out for the list of utility names") }),
      annotations: READ_ONLY,
    },
    async ({ file }) => {
      const foundation = await fetchRegistryItem("foundation");
      if (!foundation) throw new Error("The foundation item is missing");
      if (!file) return reply(tokenSummary(foundation));
      return reply(sourceOf(foundation.files.filter((entry) => entry.path === `src/styles/tokens/${file}.css`)));
    },
  );

  server.registerTool(
    "get_guide",
    {
      ...MCP_TOOLS.get_guide,
      inputSchema: z.object({ topic: z.enum(Object.keys(GUIDES) as [keyof typeof GUIDES, ...(keyof typeof GUIDES)[]]) }),
      annotations: READ_ONLY,
    },
    async ({ topic }) => {
      const skill = await fetchRegistryItem("skill");
      const guide = skill?.files.find((file) => file.path.endsWith(`/${GUIDES[topic]}`));
      if (!guide) throw new Error(`The ${topic} guide is missing`);
      return reply(guide.content.replace(/^---\n[\s\S]*?\n---\n/, "").trim());
    },
  );

  return server;
}
