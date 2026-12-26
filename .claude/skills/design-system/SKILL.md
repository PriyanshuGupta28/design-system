---
name: design-system
description: Architecture, naming conventions and workflows for this repository's design system (Next.js 16 App Router + React 19 + Tailwind CSS v4 + Base UI, TypeScript) and its docs site. Use whenever creating, editing, reviewing or deleting anything in src/ (design tokens, theming, colour/radius/shadow/motion/layout values, Base UI wrappers, primitives, composites, patterns, hooks, icons, utilities, the home page or the component docs pages with sidebar and table of contents), or when asked "where does X go", "how do I add a component/token/docs page", or to keep the design system consistent.
---

# Design System

A token-driven React component library built on **Base UI** (`@base-ui/react`),
documented by a Next.js site in the same repo. Every visual value comes from a
**token**; every component lives in exactly one **tier**; every file follows one
**naming convention**.

> **Keep this skill current.** Any change to structure, conventions, tokens,
> tiers, dependencies or workflows must update this file and the affected
> `references/*.md` **in the same change**. A change that makes this skill
> inaccurate is incomplete. Add a dated line to "Changelog" at the bottom.

## Repository map

```text
src/
├── app/                          # Next.js App Router: the docs site (consumes the library)
│   ├── layout.tsx                #   <html data-theme>, THEME_SCRIPT, SkipLink, SiteHeader
│   ├── (marketing)/page.tsx      #   "/"  home / landing page
│   ├── not-found.tsx             #   404 page; animated drawing in _components/not-found/
│   ├── (docs)/layout.tsx         #   docs shell: sticky left sidebar
│   ├── (docs)/components/        #   "/components" overview + one folder per component page
│   ├── _components/layout/       #   site-header, site-footer, top-banner, header-bar, header-tile, header-tools, star-button, site-link, logo, docs-nav, skip-link
│   ├── _components/library/      #   component-card, component-thumbnails (one drawing per component)
│   ├── _components/docs/         #   docs-page, docs-section, component-showcase, install-command, copy-button, previews, code
│   ├── _lib/registry.ts          #   builds the /r/*.json install registry from the source tree
│   ├── r/[name]/route.ts         #   serves it (shadcn-compatible); /r/registry.json is the index
│   ├── _lib/docs-markdown.ts     #   a component page as Markdown; docs/[name]/route.ts serves /docs/{slug}.md
│   ├── _lib/mcp/                 #   the MCP server's tools; mcp/route.ts serves it at /mcp
│   └── _config/                  #   site.ts (name, MAIN_NAV), docs-navigation.ts (DOCS_NAV)
│   ├── (blueprints)/blueprints/      #   "/blueprints" overview + "/blueprints/[category]" galleries
│   └── _components/blueprints/     #   blueprints-nav, blueprint-card
├── components/                   # THE LIBRARY. Public API: "@/components"
│   ├── primitives/               #   tier 1: one folder per Base UI component (37) — see base-ui.md
│   ├── composites/               #   tier 2: theme-switcher, form-field…
│   ├── patterns/                 #   tier 3: page-header, data-table…
│   └── index.ts                  #   re-exports all tiers
├── blueprints/                   # the Blueprints gallery code (ported from a third-party MIT source, see LICENSE.md) running on OUR primitives
│   ├── ui/                       #   Origin-compatible shims over @/components + a few ported raw files
│   ├── demos/                    #   599 blueprints named {category}-{NN}.tsx (accordion-01, input-07…): do not restyle by hand
│   ├── hooks/ lib/               #   copied hooks; as-child.ts, emblor.tsx (own helpers)
│   ├── registry.ts               #   categories → blueprint ids; blueprint-loader.tsx loads them
│   └── LICENSE.md                #   Origin's MIT notice (must stay)
├── hooks/                        # use-theme, use-scroll-spy…
├── icons/                        # icon-base + {name}-icon.tsx
├── lib/
│   ├── recipes/                  # shared Tailwind class recipes (popup, control, focus…)
│   ├── theme/                    # theme constants, DOM helpers, THEME_SCRIPT
│   └── utils/                    # cn (tailwind-merge), createVariants, composeClassName
├── styles/
│   ├── tokens/                   # palette, colors, radius, shadow, motion, typography, layout, effects
│   ├── theme.css                 # maps --ds-* tokens → Tailwind utilities
│   ├── base.css                  # element defaults
│   └── globals.css               # entry, imported once by app/layout.tsx
└── types/                        # types shared across tiers
```

Outside `src/`: `skills/vane/` is the **consumer** skill, for agents that build
apps *with* Vane. This skill is for work *on* Vane. Do not mix the two.

Details: [references/architecture.md](references/architecture.md)

## Non-negotiable rules

0. **Tailwind CSS only.** Style components with Tailwind utility classes in
   `*.variants.ts`. No CSS Modules, no per-component `.css` files, no
   CSS-in-JS, and no `style` objects for static styling. The only CSS files
   are global ones in `src/styles/` (tokens, theme bridge, base). Shared
   looks come from `@/lib/recipes` (e.g. `popupSurface`, `controlBase`,
   `focusRing`), not from copy-pasted classes.
1. **Tokens only.** No hex/rgb/hsl outside `tokens/palette.css`, no arbitrary
   values (`bg-[#fff]`, `p-[13px]`). Tailwind's palette (`bg-blue-500`) exists for apps
   and blueprints, but library components never use it (ESLint fails). Use semantic utilities: `bg-primary`, `text-muted-foreground`,
   `border-border`, `bg-overlay`, `rounded-md`, `shadow-sm`,
   `duration-fast ease-standard`, `h-header`, `w-sidebar`, `max-w-content`.
   Allowed exceptions, only inside `src/components`:
   - **Base UI CSS variables:** for example `translate-x-(--drawer-swipe-movement-x)`, `origin-(--transform-origin)`, `max-h-(--available-height)` and `h-(--accordion-panel-height)`.
   - **Selectors on Base UI data-attribute values:** for example `data-[orientation=vertical]:`, `data-[side=bottom]:` and `data-[swipe-direction=left]:`. These match on state; they don't insert hard-coded values.
   - **Base UI-documented workarounds:** for example `supports-[-webkit-touch-callout:none]:absolute`.
   Need a new value? Add a token first: [references/tokens.md](references/tokens.md).
2. **Base UI only inside the library.** Only `src/components/**` imports
   `@base-ui/react`. The app uses our wrappers from `@/components`.
   How to wrap: [references/base-ui.md](references/base-ui.md).
3. **Dependency direction is one-way:**
   `app → patterns → composites → primitives → (lib | hooks | icons | types | @base-ui/react)`.
   Never import upward or sideways within a tier.
4. **Imports.** App code imports from `@/components`, `@/hooks`, `@/icons`,
   `@/lib/*`. Library code imports from the tier barrel
   (`@/components/primitives`), never the root barrel `@/components`
   (circular) and never another component's internal files.
5. **Server first.** Add `"use client"` only to files that use state, effects,
   context or browser APIs (e.g. `drawer.tsx`, `theme-switcher.tsx`,
   `use-theme.ts`). Thin Base UI wrappers that just spread their props stay
   server-safe because Base UI ships its own client boundary.
   **Exception:** a component that can be a `render` target (e.g. `Button` in
   `<DialogTrigger render={<Button />}>`) *and* wraps or restructures its
   `children` must be `"use client"`. Otherwise it renders on the server
   before the trigger hands it the label, and the label is lost.
6. **One component per folder** with a fixed anatomy:
   [references/component-anatomy.md](references/component-anatomy.md).
7. **Naming:** [references/naming-conventions.md](references/naming-conventions.md).
   Files/folders `kebab-case`; components `PascalCase` named exports; hooks
   `use-x.ts` → `useX`; constants `SCREAMING_SNAKE_CASE`; tokens `--ds-{category}-{role}`.
8. **Accessible by default.** Semantic HTML landmarks (`header`, `nav` with
   `aria-label`, `main#main-content`, `aside`), visible focus
   (`focus-visible:outline-ring`), `aria-current` for active links, an
   `aria-label` on every icon-only control and every ToggleGroup, a
   `DrawerTitle` on every Drawer, and support for `prefers-reduced-motion`
   (the motion tokens already do this).
9. **Theme-safe.** Every colour token exists in both the light
   (`:root, [data-theme="light"]`) and dark (`[data-theme="dark"]`) blocks.
   Theme logic lives only in `src/lib/theme` + `useTheme`. Never read or
   write `data-theme` or `localStorage` theme keys anywhere else.

## Workflows

### Add a component

1. Pick the tier. A single Base UI component (even one with several parts) or
   a plain HTML element is a **primitive**. A combination of our components is
   a **composite**. A product-level section is a **pattern**.
2. Create `src/components/{tier}/{name}/` from
   [component-anatomy.md](references/component-anatomy.md). If it wraps
   Base UI, follow [base-ui.md](references/base-ui.md) and read
   `node_modules/@base-ui/react/docs/react/components/{name}.md` first.
3. Export it: `{name}/index.ts` → tier `index.ts`.
4. Add a docs page and a `DOCS_NAV` entry: [references/docs-site.md](references/docs-site.md).
5. Run `npx tsc --noEmit && npm run lint && npm run build`.
6. Update this skill if the change added a new convention.

### Add or change a token

[references/tokens.md](references/tokens.md): palette → semantic (light + dark) → `theme.css` mapping.

### Add a docs page / change the docs layout

[references/docs-site.md](references/docs-site.md).

### Change the MCP server or the consumer skill

[references/agents.md](references/agents.md). Update `skills/vane/` whenever a change
alters how people install, compose or theme components.

### Add a hook / icon / util

- **Hook:** add `src/hooks/use-{name}.ts` exporting `use{Name}`, then re-export it from `hooks/index.ts`.
- **Icon:** add `src/icons/{name}-icon.tsx` that renders `<IconBase>`, then re-export it from `icons/index.ts`.
- **Util:** add `src/lib/utils/{name}.ts` as a pure function, then re-export it from `lib/utils/index.ts`.
- **Recipe:** if 2+ components need the same class string, add it to `src/lib/recipes/{group}.ts` and re-export it from `lib/recipes/index.ts`.

## Next.js in this repo

This is Next.js 16.5 and may differ from your training data. Read
`node_modules/next/dist/docs/` before using a Next API. Points that matter here:

- **Proxy:** `proxy.ts` replaces `middleware.ts`.
- **Config:** `cacheComponents` and `partialPrefetching` are on.
- **Route types:** `LayoutProps<"/">` and `PageProps<"/x">` are global types. A route-group layout such as `(docs)/layout.tsx` is typed with the URL it sits at (`"/"`), not the group name.
- **Folder conventions:** `_folder` is private (not a route) and `(folder)` is a route group (not part of the URL).
- **`<html>` attributes:** it carries `suppressHydrationWarning` (for the theme script) and `data-scroll-behavior="smooth"`.

## Done checklist

- [ ] No raw colours, arbitrary values or default-palette classes (except the rule 1 exceptions)
- [ ] `@base-ui/react` imported only under `src/components`
- [ ] Right tier, right folder, names per convention; barrels updated
- [ ] `"use client"` only where required
- [ ] Works in light and dark, and keyboard-only, and with a screen reader
- [ ] Docs page + `DOCS_NAV` entry added for new components
- [ ] This skill and its references updated for any new convention
- [ ] `npx tsc --noEmit`, `npm run lint`, `npm run build` pass

## Changelog

- 2026-12-26: The header is two ink blocks at the edges of the page width (`max-w-page`, same side padding as the pages): the logo at the far left, everything else at the far right (`layout/header-bar.tsx`). `StarButton` (`layout/star-button.tsx`, `REPO_URL` in `_config/site.ts`) is its one solid button and replaced "Get started", which opened the same page as "Components". No star count: pages are fully static, so it would go stale.
- 2026-12-26: `ToggleGroupItem` uses the new `rounded-md-inset` (`--ds-radius-md-inset`, md minus the 1px border and 2px padding) instead of `rounded-sm`, so the pressed segment follows the corners of its group at every radius.
- 2026-12-26: Foundations pages: `/docs/colors` (`PaletteGrid`) and `/docs/typography` (`Specimens`), parts in `_components/foundations/`, values read from the installed `tailwindcss/theme.css` at build time (`_lib/tailwind-theme.ts`). They have a `DOCS_NAV` section and a header dropdown; the header bar is now `max-w-4xl`. **Tailwind's own palette is on again**: `theme.css` no longer clears `--color-*`, so `bg-teal-600` works here and in installs, and `tokens/palette-blueprints.css` (an identical copy) is deleted. Library components still use roles only; an ESLint rule for `src/components` and `src/lib/recipes` enforces it. `COMPONENT_SECTIONS` is now "sections with component pages", not "all but Getting started".
- 2026-12-26: Devsloka products (`DEVSLOKA_PRODUCTS`, `MAKER` in `_config/site.ts`) are shown in three places: `TopBanner` (home page only, above the header, scrolls away), a "Devsloka" header dropdown ending in a "Made by" line (`NavSection.credit`), and a full-width row at the top of the footer. `SiteLink` picks `next/link` or a new-tab `<a>` from the address; use it wherever a list mixes both. New `animate-hop` utility (`ds-hop`, `--hop-delay`).
- 2026-12-26: Footer links lost their sliding arrows (the owner found them AI-looking). Hover and focus turn the word into a solid `bg-primary` block (`linkBlock` in `layout/site-footer.tsx`), with no transition. Do not add arrow glyphs that slide or fade in on links.
- 2026-12-26: Landing page cleaned up at the owner's request. **Every landing section sits on `bg-background`**; do not use `bg-surface` as a section band (it reads as an off grey next to the black page). The hero has no guide lines or edge drawings: beside the headline are two working controls, `HeroCorners` and `HeroColour` (`home/hero-controls.tsx`), which drive `useThemeCustomization`; `hero-theme-picker.tsx` is gone. `TokenScroll` is a CSS file being edited by scrolling (heading pinned with it, passed as `children`), with real components on the right wearing the same values; its colour sweep avoids purple. The Tokens, Library, Loop and Hero backdrops and their helpers (`Arcs`, `Pencil`, `SetSquare`, `Protractor`, `ticks`) were removed; only Blueprints and Agents keep one. `ComponentCard` uses the `outline` card. `main` on the home page is `overflow-x-clip` because the corner marks overhang the rails.
- 2026-12-25: Navbar redesigned from a reference the owner chose: a compact ink bar floating at the top, sticky (`layout/header-bar.tsx`, `--ds-layout-header-height` is now `4.5rem`: the bar plus its gaps). Logo tile left; links, the "Agents" dropdown (MCP server, Agent skill), two icon settings and a paper "Get started" button right. It uses our `NavigationMenu`; dropdown rows have a drawn tile (`layout/header-tile.tsx`). The current page is only a full-strength word. Corners come from the radius tokens, so the bar is square until a visitor rounds the site. `MAIN_NAV` takes pages or groups (`NavSection`). Below `lg`, "Menu" opens a panel under the bar with the links and `DocsNav`. New utility `on-ink` (theme.css): put it on an ink surface that holds other components and the colour roles inside follow ink, including a visitor's accent; give popups on it `shadow-lg`, because `shadow-popup` has a white top edge. `cn` now knows `shadow-popup|well|thumb`, so such an override wins. `ThemeCustomizer` gained a `trigger` prop; `LogoMark` is the logo without its badge. **The owner rejected, so do not bring back:** the scroll-progress line, a line under the current link, the "sheet 01" caption and corner marks, card-index tabs, and a bar that unfolds into large panels.
- 2026-12-25: Pages for the MCP server and the skill (`/docs/mcp`, `/docs/skill`), linked from the header, sidebar, footer and the home page's agents section. The header nav now shows from `lg` (was `md`). `useSiteOrigin` holds the served address for copyable commands. Count components with `COMPONENT_SECTIONS`, not `DOCS_NAV`, which has non-component entries too.
- 2026-12-25: Agent access for people who build with Vane (see references/agents.md): an MCP server at `/mcp` (`app/_lib/mcp/`, `@modelcontextprotocol/server`, `zod`), component docs as Markdown at `/docs/{slug}.md` (read from the page's element tree), a registry index at `/r/registry.json`, and the consumer skill `skills/vane/`, installable from `/r/skill.json`. Fixed: `foundation` shipped a `hooks/index.ts` that re-exported hooks it did not include, so every install failed to type-check.
- 2026-12-10: Navbar redesigned as a drawing's title block: three cells split by hairlines (brand with a "React · sheet 01" line, a numbered index, tools), registration marks where the header edge meets the page rails, and a scroll-progress line with a plus marker along the bottom edge (`layout/header-progress.tsx`, DOM-driven, no state). The links (`layout/header-nav.tsx`) are plain words with room around them; one dimension line (hairline with an end tick each side) slides under the hovered or current link. Square, no pills, no frames.
- 2026-12-10: The loop section is an assembly line (`home/process.tsx`): one part rides a rail through four gates (read, place, style, verify), each gate keeping its mark; the terminal version is gone. Agents and loop backdrops are drawn once and mirrored for the right side so both edges match. The footer ruler was removed.
- 2026-12-10: Landing backdrops (`blueprint/backdrops.tsx`, `blueprint/hand.tsx`): each section has a drawing behind it (instruments, arcs, hatching, wiring, margin notes in the Caveat hand font, `font-hand`). Marks come from a seeded hand-drawn generator (`handLine`, `handCircle`, `handArrow`, `hatch`, `ticks`), so they are deterministic but not machine-ruled, and draw on via `DrawPath`. Keep them at the section edges, hidden below `md`, and `aria-hidden`; sections that hold a backdrop use `isolate` so `-z-10` stays inside them.
- 2026-12-10: Landing sections reworked to stop looking generic. Token section is now a scroll-scrubbed stage (`home/token-scroll.tsx`, `useScrollProgress`): real components wear CSS variables set on a wrapper (radius, an accent hue, the `--spacing` unit), so the drawing is the library itself. The loop is an agent terminal replayed on a loop (`home/process.tsx`, keyframes `ds-type`, `ds-caret`). Closing CTA has orbiting dashed rings and a real install command; the footer has a ruler, link arrows and an outlined wordmark that traces itself (`bp-draw-text`). Note: a wrapper that overrides `--ds-radius-md` must also re-declare `--ds-radius-*-inner`, which are derived at `:root`. The footer year is a constant on purpose (reading the clock would make it dynamic under cacheComponents).
- 2026-12-10: Square by default. `--ds-radius-sm|md|lg|xl` are `0` (only `full` stays round, for pills, switches and avatars); `*-inner` use `max(0rem, …)`. `DEFAULT_RADIUS` in `lib/theme/customization.ts` is `0`; the theme customiser rounds the site (sm = r/2, md = r, lg = 1.5r, xl = 2r). Landing: section headings, library tabs, component cards, figure labels and process steps are centred; the token section is a scroll-driven pinned drawing (`home/token-scroll.tsx`: radius, then colour, then spacing).
- 2026-12-10: Landing page redesigned around one drawing language. Shared toolkit in `app/_components/blueprint/` (`Reveal` + `useInView` hook, `DrawPath`/`FadeIn`/`Caption`/`measureH|V`, `Sheet` with corner marks and a figure label; theme.css utilities `bp-draw`, `bp-fade`, `animate-blink`, `animate-ping-ring`). Home parts in `app/_components/home/`: `hero` (+ `hero-stage`, `hero-theme-picker`, the morphing `hero-diagram`), `anatomy`, `library-browser`, `blueprints-teaser`, `agent-figures`, `process`, `closing`. New sections should draw with the toolkit (lines draw on when scrolled into view, everything else fades up) rather than add new animation styles.
- 2026-12-10: Theme customiser (`ThemeCustomizer` composite, `useThemeCustomization`, `lib/theme/customization.ts`, header button). Visitors pick an accent, a neutral tone and a radius; it overrides `--ds-radius-*`, `--palette-neutral-*`, `--ds-color-ink*|primary*|ring` on `<html>` (inline style), saves `ds-customization` in localStorage and `CUSTOMIZATION_SCRIPT` replays it before paint. The library still ships with no accent hue (default is ink); the owner asked for visitor-chosen accents. Preset hex values live in `customization.ts` as picker data, the only hex outside `palette.css`. Theme logic stays in `src/lib/theme`; new icons: palette, sparkles, rotate-ccw.
- 2026-12-10: SEO. All metadata comes from `app/_config/seo.ts` (`componentMetadata(slug)`, `blueprintMetadata(slug)`, `pageMetadata`; keyword aliases per component and blueprint category). A new component page must call `componentMetadata("slug")` and pass `slug` to `DocsPage` (adds BreadcrumbList + TechArticle JSON-LD); a new blueprint category needs an entry in `BLUEPRINT_ALIASES`. Share images are static PNGs at `/og/{type}/{slug}` (`app/og/[type]/[slug]/route.tsx`, no web fonts, ~60KB). Also `sitemap.ts`, `robots.ts`, `manifest.ts`, `/llms.txt`, root `metadataBase`/viewport/robots, site JSON-LD in the root layout. Set `NEXT_PUBLIC_SITE_URL` in production (`.env.example`).
- 2026-12-10: Full blueprints QA (16 agents, all 599 demos). `base.css` no longer positions `body` except on iOS (`@supports (-webkit-touch-callout: none)`): a positioned, tall body made React Aria popovers (date pickers) open ~7000px off-screen when they flipped above the trigger. `Slider` gained `thumbTooltip` (value bubble while dragging or keyboard-focused; the blueprints shim maps `showTooltip`/`tooltipContent` onto it). Also: `DropdownMenuLabel` shim is a plain div (no group needed), dialog shim opens long dialogs at the top, `aria-invalid` draws the error border (`controlSurface`), breadcrumb separators centred, `PopoverAnchor` honoured, blueprints layout mounts the `useToast` toaster.
- 2026-12-10: Added the 404 page (`app/not-found.tsx`, drawing in `_components/not-found/not-found-diagram.tsx`, keyframes `ds-reveal|run|ping|blink|fade-up` in `motion.css`, new `ArrowLeftIcon`). Lit buttons in joined groups (a caller squares segments with `rounded-none`): only the group's outer ends keep the side gutter, so the seam is one line; the face uses `rounded-[inherit]` so `first:rounded-s-md`/`last:rounded-e-md` round the face too; focus ring is inset. This closes the old "faint seam" known gap. Event-dialog (calendar-33): fixed-height time selects and capped dropdown, colour radios `flex-row`.
- 2026-12-09: `BlueprintCard` always centres the three own blueprints at the top of each category (`{category}-01..03`, which have no upstream layout entry); an explicit `BLUEPRINT_LAYOUT` entry still wins. Measured: all 84 are centred in their stage.
- 2026-12-09: Full blueprints review (all 28 categories, screenshots in dark, samples in light). Shared fixes: `splitAsChild` no longer leaves the child's own children on the render element (they replaced the Button face and label); `Button` label follows `justify-between`/`justify-start` on the frame and the face follows `rounded-full`/`rounded-none` (selector variants on `group/btn`); Slider uses `thumbAlignment="edge"`; Checkbox is `align-middle`; blueprints layout mounts the sonner `<Toaster />` (themed by our `useTheme`, not next-themes); calendar nav arrows centre their icon. Demo fixes: Base UI `MenuGroupLabel` must sit inside a `MenuGroup`; RadioGroup is `flex-col` by default so rows need `flex-row`; never put `-z-10` on an input add-on. Known gap: lit buttons in joined groups (`rounded-none` + `first:`/`last:`) still show a faint seam from each segment's side gutter.
- 2026-12-09: Popover blueprint pass (screenshotted all 12 open, dark and light). Dark `ink` is now neutral-900 with a new `ink-edge` token (neutral-600 in dark, neutral-950 in light, used by the primary button frame) so the primary button no longer melts into near-black popups. The blueprints `Button` shim drops padding classes on lit variants (they smeared the side rim). Badges anchored to an icon button need `-top-5 ml-3` because the label span, not the button, is their containing block.
- 2026-12-08: The blueprints use lucide-react icons (280 files), which our `src/icons` redesign never touched. `base.css` now gives every `svg.lucide` the same house style (1.75 stroke, echo via `drop-shadow`); `data-no-echo` opts out.
- 2026-12-08: Icons redrawn with the "echo" look: custom rounded geometry in the top-left 22×22, and a copy of the artwork pushed 1.5px down-right at low opacity. Line icons wrap strokes in `<Echo>`; closed shapes draw `{...ECHO_FILL}` first. Replaces the earlier duotone tint note. New icons must use one of the two.
- 2026-12-08: Icons are now duotone: `IconBase` uses a 1.75 stroke, and closed-shape icons (check-circle, x-circle, info, alert-triangle, sun, moon, monitor, copy) add a `fillOpacity={0.16}` tint layer under the stroke. New closed-shape icons should do the same.
- 2026-12-08: The product is named **Vane** (`SITE.name` in `app/_config/site.ts`; the only place the name is defined). Its mark is "Shutter" (`app/_components/layout/logo.tsx`): four tiles turned a quarter each around a square opening, fading as they go. `app/icon.svg` is the favicon and must match. The skill folder keeps the name `design-system`.
- 2026-12-05: Initial architecture (tokens, tiers, Button).
- 2026-12-05: Redesigned the primary Button as the black "ink" button: a black frame with black top/bottom borders and a faded white rim on the left/right edges, a face lit from above by a radial light, and a label span (three layers inside one `<button>`). Added `ButtonLink`, `ink` colour tokens, `styles/tokens/effects.css` (gradient tokens), the `radius-md-inner` token and tailwind-merge entries for them. `Button` is now `"use client"`. `secondary` and `danger` gained a forced-colors border.
- 2026-12-05: Added a shared `ApiTable` for docs pages, plus scroll-spy pinning for jumped-to sections. `Fieldset` and the group components share `gap-3` (Base UI `render` doesn't merge classes). Added the danger `tone` on menu items and toast type tints.
- 2026-12-05: Added `tailwind-merge` (configured with our theme names in `cn.ts`). Docs pages for all 37 components, grouped into six `DOCS_NAV` categories. Added the `_examples/` convention for client examples.
- 2026-12-05: Tailwind-only rule (no CSS Modules). Wrapped every documented Base UI component (37 primitives). Added `lib/recipes` (popup, control, focus, disabled, overlay), icons for indicators, and `SpinnerIcon`. The Toggle variants are `ghost | outline`.
- 2026-12-05: Adopted Base UI (`@base-ui/react` 1.9). Added the theme system (light/dark/system, no-flash script), layout tokens, a docs site (home page, `/components` with sidebar + scroll-spy TOC), Drawer, ToggleGroup, ThemeSwitcher and icons. Moved `lib/constants` into `lib/theme`.
- 2026-12-05: Secondary and danger buttons now use the same three-layer lit construction as primary (frame with edge borders and rim, face with sheen, label span). Added `link` variant (real underline fading in on hover and focus-visible). Replaced `secondary-hover`/`danger-hover` tokens with `secondary-edge`, `danger-solid`, `danger-edge`. Outline and ghost stay quiet (hover fill only).
- 2026-12-05: Added `Card` primitive (frame > face > content, one `--card-padding` variable, variants default/ink/outline, `as` for the element) and its docs page. Toggle now shows the lit secondary material when pressed (client component, same layers as Button). OTP slots are recessed wells (`shadow-well`). New tokens: `surface-edge`, `*-glow`, `surface-rim`, `shadow-well`, `radius-xl-inner`.
- 2026-12-05: Dark `secondary-edge` is now grey (neutral-700), not near-black, so Secondary and pressed Toggle keep a visible outline on dark surfaces. Change it in the token, never per component.
- 2026-12-05: Form-control docs previews now use `FormPreview` (one Card, 20px padding and field gap). `Field` gap is 8px (was 6px) and `Form` gap is 20px (was 24px).
- 2026-12-05: Floating surfaces share the lit look (`popupSurface`, `modalSurface`, `shadow-popup`); highlighted menu rows are lit, danger rows light up red. Toast rebuilt: status icons (`ToastIcon`), neutral lit surface, small secondary action button, promise toasts (`toastManager.promise`) with a docs section. New icons: alert-triangle, check-circle, x-circle, info.
- 2026-12-05: Popups, menus, dialogs, drawers and toasts use the plain `bg-background` (no gradient) so row highlights don't clash. Glow gradients stay on Card/Button/forms only.
- 2026-12-05: Removed the indigo brand palette. There is no accent hue: `primary` is ink (neutral-950 light, neutral-50 dark) and `ring` follows the foreground. Do not add a coloured accent without the owner asking.
- 2026-12-05: Slider and Switch thumbs are now a wide, low pill with a ring and grip line (`thumbPill` recipe, `shadow-thumb` token). Switch track is `h-6 w-11`.
- 2026-12-05: Switch is one-colour and inverts: off = black track + white thumb, on = white track (hairline) + black thumb; thumb has no ring or dash.
- 2026-12-05: Light-mode danger material brightened: `danger-solid` is `red-650` (#cc2222, new palette step) with a gentler light-theme `danger-sheen`; dark theme keeps red-700 with the stronger sheen. Every button label still measures at least 4.5:1 (worst 4.81:1).
- 2026-12-07: Blueprints made our own: visible text reworded in all files, generated SVG artwork replaces the upstream images, and three original blueprints per category (`{category}-01..03`, built from `@/components`) sit at the top (the former -01.. shifted by 3).
- 2026-12-07: The gallery is now **Blueprints** (`/blueprints`, was `/examples`, originally `/origin`). Files are renamed from `comp-NNN` to `{category}-{NN}` (accordion-01, input-07), default exports to `Accordion01`, code to `src/blueprints/`, components to `BlueprintCard` / `BlueprintLoader` / `BLUEPRINT_*`, CSS to `blueprints.css` + `palette-blueprints.css`. The registry/install ids follow (`/r/accordion-01.json`).
- 2026-12-06: Added `/origin`: Origin's 599 examples rendered on our primitives via shims in `src/blueprints/ui` (see docs-site.md, Origin pages). New primitives (plain markup): Badge, Textarea, Table, Breadcrumb, Pagination, each with a docs page. `cn` now accepts clsx-style objects and arrays. New accordion parts `AccordionHeader` and `AccordionBareTrigger`. ESLint skips third-party Origin code; unused names prefixed `_` are allowed. Dependencies added for the demos: lucide-react, react-aria(-components), react-day-picker, date-fns, @headless-tree, @tanstack/react-table, cmdk, input-otp, sonner, dnd-kit and others (see package.json).
- 2026-12-06: New home page: large headline hero with a blueprint diagram of the button, hairline guides, and a tile per component (live previews where simple). Parts in `app/_components/home/`.
- 2026-12-07: Example cards: "View code" opens a large modal (install command + file tabs) fed by new `/r/comp-NNN.json` registry items; upstream brand names removed from example text.
- 2026-12-06: The ported gallery code now lives in `src/blueprints/` (was `src/origin/`): imports are `@/blueprints/ui/*` (shims), demos in `src/blueprints/demos/`, loader `blueprint-loader.tsx`, CSS `styles/blueprints.css` + `tokens/palette-blueprints.css` (`--palette-blueprints-*`). The upstream licence stays in `src/blueprints/LICENSE.md`.
- 2026-12-06: `/blueprints` overview now uses `ComponentCard` (three per row) with thumbnails per category; added alert, banner, calendar, crop, stepper, timeline, other drawings and an alias map.
- 2026-12-06: New `ComponentCard` with an SVG line-drawing thumbnail per component (`_components/library/`), used on the home page and `/components`. A new component page needs a thumbnail entry.
- 2026-12-06: `/origin` renamed `/blueprints` (route group, components folder, nav, page text); its images moved to `public/media/`. The ported source stays in `src/blueprints/` with its licence.
- 2026-12-06: Component pages: `ComponentShowcase` at the top (install command with package-manager tabs + Preview/Code tabs), Usage moved to the bottom, new `ComponentPreview` stage and copyable `CodeBlock`; `/r/*.json` registry so `npx shadcn add` works (see docs-site.md).
- 2026-12-06: Landing page redesign: rail-and-marks layout, agent-focused cards with looping SVG illustrations, workflow strip, CTA, new `SiteFooter`, capsule `HeaderNav` with sliding pill, `Logo`; nav label Origin -> Examples; animate-scan/flow/swap/focus/travel utilities.
- 2026-12-06: Hero is a refined looping blueprint morph again (`hero-diagram.tsx`): staged choreography (retract, morph with follow-through, draw-on guides, hold), lit-from-top frame stroke, spring thumb. `hero-stage.tsx` and `ds-ripple` removed.
- 2026-12-06: Home hero diagram now animates (button blueprint draws on, then the switch blueprint with a sliding thumb, looping; static under reduced motion). New motion keyframes and `animate-*` utilities.
- 2026-12-06: /origin examples are restored to Origin's original colours and classes (the earlier colour remap broke tinted badges). New `styles/tokens/palette-blueprints.css` + `styles/blueprints.css` back Origin's colour names for `/origin` code only. Layout (grid span, centring) comes from `src/blueprints/layout.ts`. Badge uses Origin's own component. The gallery no longer names the upstream project on the page; the licence file stays in `src/blueprints/`. Principle: Origin may hard-code its own look; the design system stays unchanged.
