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

## For agents that build with Vane

The site serves an MCP server and a skill, so a coding agent can look up components,
blueprints and tokens instead of guessing. Replace the address with the deployed site's.

```bash
# MCP server: search, component docs, blueprint code, tokens, guides
claude mcp add --transport http vane http://localhost:3000/mcp

# Skill for Claude Code (.claude/skills/vane)
npx shadcn@latest add http://localhost:3000/r/skill.json

# Skill for Codex, Cursor and VS Code (.agents/skills/vane)
npx shadcn@latest add http://localhost:3000/r/skill-agents.json
```

Setup for other agents is on the site at `/docs/mcp` and `/docs/skill`.

Any MCP client that supports Streamable HTTP works, with no sign-in. The skill's source is
[`skills/vane/`](skills/vane/SKILL.md). How it is built:
[agents.md](.claude/skills/design-system/references/agents.md).

## Deploying to Cloudflare (OpenNext)

The site runs on Cloudflare Workers through [`@opennextjs/cloudflare`](https://opennext.js.org/cloudflare).
Config lives in `wrangler.jsonc` (Worker name, compatibility flags, static assets) and
`open-next.config.ts` (caching).

```bash
npm run preview   # build with OpenNext and serve it in the local Workers runtime (workerd)
npm run deploy    # build and deploy to Cloudflare (run `npx wrangler login` once first)
npm run upload    # build and upload a new version without promoting it
```

- Set `NEXT_PUBLIC_SITE_URL` (and the optional verification tokens) **at build time**,
  e.g. in `.env.production` or your CI/Workers Builds environment. They are inlined into
  the bundle, so Worker runtime variables alone are not enough.
- Every page, OG image and `/r/*.json` registry item is prerendered, so the read-only
  static-assets incremental cache is used (no R2/KV). If you add ISR or `revalidateTag`,
  switch to the R2 incremental cache in `open-next.config.ts`.
- `npm run dev` stays plain `next dev`; use `npm run preview` to test the Workers build.
