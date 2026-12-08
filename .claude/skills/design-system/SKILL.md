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
│   ├── (docs)/layout.tsx         #   docs shell: sticky left sidebar
│   ├── (docs)/components/        #   "/components" overview + one folder per component page
│   ├── _components/layout/       #   site-header, site-footer, header-nav, logo, main-nav, docs-nav, mobile-nav, skip-link
│   ├── _components/library/      #   component-card, component-thumbnails (one drawing per component)
│   ├── _components/docs/         #   docs-page, docs-section, component-showcase, install-command, copy-button, previews, code
│   ├── _lib/registry.ts          #   builds the /r/*.json install registry from the source tree
│   ├── r/[name]/route.ts         #   serves it (shadcn-compatible)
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

Details: [references/architecture.md](references/architecture.md)

## Non-negotiable rules

0. **Tailwind CSS only.** Style components with Tailwind utility classes in
   `*.variants.ts`. No CSS Modules, no per-component `.css` files, no
   CSS-in-JS, and no `style` objects for static styling. The only CSS files
   are global ones in `src/styles/` (tokens, theme bridge, base). Shared
   looks come from `@/lib/recipes` (e.g. `popupSurface`, `controlBase`,
   `focusRing`), not from copy-pasted classes.
1. **Tokens only.** No hex/rgb/hsl outside `tokens/palette.css`, no arbitrary
   values (`bg-[#fff]`, `p-[13px]`), no default Tailwind palette (disabled in
   `theme.css`). Use semantic utilities: `bg-primary`, `text-muted-foreground`,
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
