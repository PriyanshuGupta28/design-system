# Agent access: MCP server and consumer skill

For coding agents that build apps **with** Vane. Everything they get is derived from
the source, so there is nothing to keep in sync by hand except the skill's own text.

| URL | What | Built by |
|---|---|---|
| `/mcp` | MCP server: Streamable HTTP, public, read-only, stateless | `app/mcp/route.ts` + `app/_lib/mcp/` |
| `/docs/mcp`, `/docs/skill` | The pages about them, for people | `app/(docs)/docs/{mcp,skill}/page.tsx` |
| `/docs/{slug}.md` | A component page as Markdown (prerendered) | `app/_lib/docs-markdown.ts` |
| `/r/registry.json` | Index of all installable items (prerendered) | `registryIndex()` in `app/_lib/registry.ts` |
| `/r/skill.json` | The consumer skill, installs to `.claude/skills/vane` (Claude Code) | `skillItem()` in the same file |
| `/r/skill-agents.json` | The same files, installs to `.agents/skills/vane` (Codex, Cursor, VS Code) | same |

## The pages

- `/docs/mcp` lists the tools from `MCP_TOOLS` and has a tab per agent (`CLIENTS` in
  `_components/docs/connect-mcp.tsx`). Config formats change: check the vendor's docs
  before editing one. A browser that opens `/mcp` is redirected here.
- `/docs/skill` shows the skill files as installed, read at build time. Keep it fully
  static: no `"use cache"`, no request data.

## MCP server

- `tools.ts`: names, titles and descriptions, shared by the server and `/docs/mcp`
  without bundling the SDK into the page.
- `server.ts`: the six tools (`search`, `list_components`, `get_component`,
  `get_blueprint`, `get_tokens`, `get_guide`) and the server instructions.
- `search.ts`: ranking. Component synonyms come from `COMPONENT_ALIASES` and category
  synonyms from `BLUEPRINT_ALIASES` in `_config/seo.ts`; add a synonym there.
- `site-files.ts`: the only data access. `/mcp` runs at request time, where the source
  tree is not on disk, so it fetches the prerendered files above: through the
  `WORKER_SELF_REFERENCE` binding on Workers, from `localhost:$PORT` otherwise. Never
  build the address from the request, and check names before fetching. Hosting other
  than Workers or a Node server needs a third branch here.
- `get_guide` returns the files of `skills/vane`, so agents without the skill get the
  same text. A new reference file needs a line in `GUIDES`.
- Tools answer in Markdown. A wrong name returns `isError` with suggestions, not a throw.
- `next.config.ts` aliases the SDK's `_shims` to its Workers build, which leaves out ajv.
- **Worker size:** about 2490 KiB gzipped of the 3072 KiB (3 MiB) the Workers free plan
  allows, with `"minify": true` in `wrangler.jsonc` (3064 KiB without it). Check with
  `npx wrangler deploy --dry-run --outdir /tmp/x` after adding a dependency.

## Consumer skill (`skills/vane/`)

- `SKILL.md`: when it applies, workflow, rules. `references/`: setup, composition, theming.
- Write addresses as `http://localhost:3000`; `/r/skill.json` replaces them with `SITE_URL`.
- It describes an *installed* project, which differs from this repo: there is no
  `@/components` barrel until the user creates it, and no gallery colours
  (`bg-emerald-100`, `bg-destructive`). Test setup changes by installing into an empty
  Next.js app and running `next build`.

## Checking a change

Run `npm run dev`, then `claude mcp add --transport http vane http://localhost:3000/mcp`
or point the MCP Inspector at it. Before a deploy, repeat against `npm run preview`.
