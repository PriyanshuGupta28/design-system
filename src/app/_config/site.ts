import type { NavItem, NavSection } from "./navigation.types";

/** Where the site is served; the install command and `/r/*.json` registry use it. Set in production. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const SITE = {
  name: "Vane",
  description:
    "Vane is a React design system with ready-made components and blueprints. Retheme it with tokens, make it yours, and let people and AI agents extend it.",
} as const;

/** The source code. The header's Star button opens it. */
export const REPO_URL = "https://github.com/PriyanshuGupta28/design-system";

/** Our other products, all free. Shown in the header dropdown and as a row in the footer; each needs a drawing in `header-tile.tsx`. */
export const DEVSLOKA_PRODUCTS = [
  { title: "Devsloka UI", href: "https://ui.devsloka.in", description: "Animated React components" },
  { title: "ascii", href: "https://ascii.devsloka.in", description: "SVGs turned into particles" },
  { title: "Linework", href: "https://linework.devsloka.in", description: "Interactive line illustrations" },
] as const satisfies readonly NavItem[];

/** Who makes all of this. */
export const MAKER = { title: "priyanshukr.com", href: "https://priyanshukr.com" } as const satisfies NavItem;

/** The site header, in order: a page, or a group of pages shown as a dropdown. The logo links home. */
export const MAIN_NAV: readonly (NavItem | NavSection)[] = [
  { title: "Components", href: "/components" },
  { title: "Blueprints", href: "/blueprints" },
  {
    title: "Foundations",
    items: [
      { title: "Colours", href: "/docs/colors", description: "Every shade, click to copy" },
      { title: "Typography", href: "/docs/typography", description: "Sizes, weights, text styles" },
    ],
  },
  {
    title: "Agents",
    items: [
      { title: "MCP server", href: "/docs/mcp", description: "Agents look up Vane" },
      { title: "Agent skill", href: "/docs/skill", description: "Agents learn to use it" },
    ],
  },
  { title: "Devsloka", items: DEVSLOKA_PRODUCTS, credit: MAKER },
];
