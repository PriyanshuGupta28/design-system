# Design System

Token-driven React component library with a Next.js 16 showcase site.
Stack: Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · [Base UI](https://base-ui.com) (`@base-ui/react`).

## Getting started

```bash
npm install
npm run dev     # http://localhost:3000  → / (home), /components (docs)
npm run lint
npm run build
```

## Structure

```
src/
├── app/            Docs + home site. (marketing)/ = "/", (docs)/ = "/components/…"
├── components/     The design system — public API: import { Button } from "@/components"
│   ├── primitives/   one element or one Base UI component (button, drawer, toggle-group…)
│   ├── composites/   built from primitives (theme-switcher, card, form-field…)
│   └── patterns/     product-level sections (page-header, data-table…)
├── hooks/          Shared hooks (use-{name}.ts)
├── icons/          Icon components ({name}-icon.tsx)
├── lib/            utils (cn, createVariants, composeClassName) and theme
├── styles/         tokens/*.css → theme.css (Tailwind bridge) → globals.css
└── types/          Shared types
```

Dependencies flow one way: `app → patterns → composites → primitives → lib/hooks/icons/types`.

## Tokens & theming

- `styles/tokens/palette.css`: raw colours (never used directly)
- `styles/tokens/colors.css`: semantic colours per theme (`--ds-color-*`)
- `styles/theme.css`: exposes tokens as Tailwind utilities (`bg-primary`, `rounded-md`…).
  The default Tailwind palette is disabled, so only tokens can be used.
- Theme switching: `<html data-theme="light|dark">`, with light/dark/system preference
  saved in localStorage and applied before first paint (no flash).

## Conventions & AI usage

All rules (naming, folder anatomy, token workflow, checklists) live in
[`.claude/skills/design-system/`](.claude/skills/design-system/SKILL.md).
Claude Code loads this skill automatically. Other AI tools are pointed to it from `AGENTS.md`.
Give that folder to any AI or new teammate working on this repo.
