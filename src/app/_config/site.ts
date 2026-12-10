import type { NavItem } from "./navigation.types";

/** Where the site is served; the install command and `/r/*.json` registry use it. Set in production. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const SITE = {
  name: "Vane",
  description:
    "Vane is a React design system with ready-made components and blueprints. Retheme it with tokens, make it yours, and let people and AI agents extend it.",
} as const;

/** Top-level links in the site header. */
export const MAIN_NAV: readonly NavItem[] = [
  { title: "Home", href: "/" },
  { title: "Components", href: "/components" },
  { title: "Blueprints", href: "/blueprints" },
];
