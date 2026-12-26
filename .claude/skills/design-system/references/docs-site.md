# Docs site

The Next.js app in `src/app` is the documentation and marketing site. It
**consumes** the library through public imports and never defines
design-system components itself.

## Routes & layout

| URL | File | Layout |
|---|---|---|
| `/` | `(marketing)/page.tsx` | Home page sections, full width |
| `/components` | `(docs)/components/page.tsx` | Docs shell, cards built from `DOCS_NAV` |
| `/components/{name}` | `(docs)/components/{name}/page.tsx` | Docs shell + TOC |
| `/docs/colors`, `/docs/typography` | `(docs)/docs/{colors,typography}/page.tsx` | Docs shell + TOC; values come from `_lib/tailwind-theme.ts`, class names must be written out in the page |
| `/docs/mcp`, `/docs/skill` | `(docs)/docs/{mcp,skill}/page.tsx` | Docs shell + TOC (see agents.md) |

```
┌──────────────────────── SiteHeader (sticky, h-header) ────────────────────────┐
│ [▚ Vane]      [Components  Blueprints  Foundations ⌄  Agents ⌄  Devsloka ⌄  ◔ ☼ Star] │
├──────────────┬─────────────────────────────────────────┬──────────────────────┤
│ DocsNav      │ DocsPage <main id="main-content">       │ TableOfContents      │
│ (w-sidebar,  │   <article max-w-content>               │ (w-toc, sticky,      │
│  sticky,     │     h1 + description                    │  scroll spy, xl+)    │
│  lg+)        │     DocsSection × n                     │                      │
└──────────────┴─────────────────────────────────────────┴──────────────────────┘
```
- **Below `lg`:** the main links and `DocsNav` are in the panel that "Menu" opens under the header, with the Star button.
- **Below `xl`:** the TOC is hidden.

## Single sources of truth

- `_config/site.ts`: `SITE` (name, description), `REPO_URL` (the header's Star button), `DEVSLOKA_PRODUCTS` and `MAKER` (header, footer, home banner), and `MAIN_NAV` (header links; an entry with `items` is a dropdown, and each of its pages needs a drawing in `header-tile.tsx`).
- `_config/docs-navigation.ts`: `DOCS_NAV`. It feeds the sidebar, the phone menu and the `/components` cards.
- In a page, the `SECTIONS` object feeds both the headings (`DocsSection section={…}`) and the TOC (`toc={Object.values(SECTIONS)}`), so the ids can't drift apart.

## Adding a component page

1. Create `src/app/(docs)/components/{slug}/page.tsx` (copy `button/page.tsx`).
2. Export `metadata` with `title` and `description` (the same description as in `DOCS_NAV`).
3. Define `SECTIONS` with `as const satisfies Record<string, TocItem>`. Order:
   1. **Top of the page, not a section:** `<ComponentShowcase slug code>{default example}</ComponentShowcase>` is the first child of `DocsPage`. It renders the install command (npm/pnpm/yarn/bun tabs with copy) and a Preview / Code tab pair; `code` is the usage snippet.
   2. **Anatomy:** multi-part components only. Show every exported part, nested as it must be composed.
   3. **Examples:** one section each for the variants, sizes and states that exist, plus composition (e.g. inside `Field`, with a `Button` trigger via `render`) and controlled usage where relevant.
   4. **Accessibility:** what Base UI handles (keyboard, ARIA), plus what the consumer must provide (labels, titles).
   5. **API:** a table of each exported part, the Base UI part it wraps, and the props we add. Base UI props pass through, so link to the Base UI docs for the rest.
4. Wrap the page in `<DocsPage title description toc={Object.values(SECTIONS)}>`, with one `<DocsSection section={SECTIONS.x}>` per entry. The page is also read as Markdown (`/docs/{slug}.md`): plain `p`, `ul`, `ol`, `h3`, `a`, `CodeBlock` and `ApiTable` come through, anything else is taken for a live preview and skipped.
5. Then the **API** section as `<ApiTable rows={…} />` from `_components/docs/api-table.tsx` (`{ part, wraps, props }`). Never define a local table.
6. Use `<ComponentPreview>` for live examples (pass `className` to change the layout, e.g. `flex-col items-stretch max-w-sm mx-auto`). Under each preview, add a `<CodeBlock code={…}>` whose code matches it exactly.
7. **Every example must work.** Overlays open, menus navigate, forms validate. Triggers compose our `Button` via `render`, never a bare `<button>`.
   Finally a **Usage** section (`SECTIONS.usage`, last in `SECTIONS`) repeats the import and snippet as reference at the bottom.
8. Add one entry (`component(title, slug, description)`) to the right category in `DOCS_NAV`. Every page has exactly one entry and every entry has a page.

### Interactive examples (client state)

Pages are Server Components and can't pass functions to client components.
When an example needs state, handlers or hooks (controlled value, `onValueChange`,
`useToastManager`, a render-function child), put it in a client file in a private
folder next to the page:

```
src/app/(docs)/components/{slug}/
├── page.tsx
└── _examples/
    └── {slug}-{example}.tsx    # "use client"; export function {Name}{Example}Example()
```

Keep each example small. Its `CodeBlock` shows the file's component body.

## Scroll spy & anchors

- **`useScrollSpy(ids)`:** in `src/hooks`, it returns the last heading scrolled past the header offset. At the bottom of the page it returns the last id. A section the user jumps to (a TOC link or a URL `#hash`) stays active, even if it can't reach the top, until the user scrolls by hand (wheel, touch or keys).
- **Header offset:** comes from `html { scroll-padding-top }` in `styles/base.css`. Anchor jumps and the spy share this single value, so change it only there.
- **Active links:** an active TOC link gets `aria-current="location"` and an active nav link gets `aria-current="page"`.

## Theming

- **On load:** `THEME_SCRIPT` (from `@/lib/theme`) is inlined in `<head>`. It sets `data-theme` before first paint from `localStorage["ds-theme"]` (`light` | `dark` | `system`), so there is no flash.
- **Switching:** `ThemeSwitcher` → `useTheme()` writes the choice and updates the attribute. It also follows OS changes while set to `system`, and syncs across tabs.
- **Hydration:** `preference` is `null` until hydrated, which is expected, not a bug.

## Accessibility

- **Skip link:** `SkipLink` is the first focusable element and targets `#main-content`. Every page renders exactly one `<main id="main-content">`; `DocsPage` does it for docs pages.
- **Landmarks:** every `nav` has a unique label: "Main", "Documentation", or the TOC's "On this page" heading.
- **Headings:** one `h1` per page. Sections use `h2` and items inside them use `h3`.
- **Code blocks:** they're keyboard-scrollable (`tabIndex={0}` with an `aria-label`).

## Planned (not built yet)


- **Playground:** live controls generated from `createVariants`.
- **Code blocks:** Shiki highlighting (the copy button and the Preview/Code tabs exist).
- **Docs:** props tables, then foundations pages (colours, radius, motion).
- **Home page:** a demo of friction detection.

Update this list as items land.

## Form-control previews

Every example for a form control (field, fieldset, form, input, checkbox, checkbox-group, radio-group, switch, number-field, otp-field, slider, select, combobox, autocomplete) uses `FormPreview` (`_components/docs/form-preview.tsx`), never a bare `ComponentPreview`. It puts the example in one `Card`, so the rhythm is the same on every page:

- card edge to content: `--card-padding` (20px) on all four sides
- between fields: `--card-padding` (20px); do not add your own gaps or `max-w-*` on `Field`, fields fill the card
- inside a field: label, control, description and error are 8px apart (`Field` is `gap-2`)
- `Form` stacks fields at `gap-5`; a control that has no visible label in an example still needs an `aria-label`, but prefer a `FieldLabel`

## Blueprints pages (`/blueprints`)

`/blueprints` shows the 599 examples ported from Origin (MIT, `src/blueprints/LICENSE.md`; keep that notice) rendered with this design system. Rules:

- **Examples are copied, not rewritten, and keep Origin's own look.** Files in `src/blueprints/demos/` keep Origin's JSX and classes. They import `@/blueprints/ui/*`, which are **shims** (Origin's Radix/shadcn API on our primitives) or Origin's own files. The examples may look different from the design system on purpose: Origin is a separate gallery, so when an example needs its own colours or markup, hard-code it there or in its `src/blueprints/ui` file; do not bend the design system to fit. Never remap colours in the examples (an earlier remap collapsed `bg-emerald-100` and `text-emerald-600` into one colour and broke tinted badges).
- **Origin's colour names** work through `styles/blueprints.css` (shadcn names such as `accent`, `destructive`, `popover`, `card`); Tailwind's own palette comes from Tailwind. This is an exception to "tokens only" for `/blueprints` code: design-system components never use those names.
- **Layout comes from Origin's metadata** in `src/blueprints/layout.ts` (`span` 2 or 3 columns, `style` 1 centred or 2 centred text), applied in `blueprint-card.tsx` on a 12-column grid like Origin's own gallery. Without it, inline examples (badges, buttons) sit top-left.
- **Re-porting:** to refresh from upstream, re-copy the pristine files and apply only: import rewrites (`@/registry/default/ui` to `@/blueprints/ui`, `hooks` to `@/blueprints/hooks`, `lib/utils` to `@/lib/utils`, `components` to `@/blueprints/examples`), the state-attribute renames below, and the hand fixes (accordion `AccordionPrimitive`, two `SelectPrimitive` triggers in other-28/589, calendar-04 `onChange`, emblor import in input-39/57). Never overwrite the shims.
- **No credit on the page.** The gallery pages do not name or link the upstream project; the MIT notice stays in `src/blueprints/LICENSE.md` and must remain with the code.
- **Shim rules** (`src/blueprints/ui/*`): `asChild` becomes `render` via `lib/as-child.ts`; Radix attributes become Base UI ones (`data-[state=checked]` to `data-checked`, `data-[state=active]` to `data-active`); props that only exist in Radix are accepted and ignored with a `_name` prefix (`showArrow`, `delayDuration`, `collapsible`…). A missing primitive goes into `src/components/primitives` first (Badge, Textarea, Table, Breadcrumb, Pagination were added this way), then gets a shim.
- **Origin's own files** (badge, calendar, calendar-rac, datefield-rac, checkbox-tree, command, cropper, multiselect, resizable, select-native, stepper, timeline, tree, sonner, toast, toaster, progress) are kept exactly as published; they are excluded from lint with the examples. Badge is Origin's own (not our Badge) so its variants, `asChild` link and colours match.
- **Rendering:** examples mount in the browser only (`ssr: false`, code-split per example in `blueprint-loader.tsx`), each inside an error boundary. Many read the date or window while rendering, which cannot be prerendered. The category page reads each example's source with a cached `readFile` for the "View code" disclosure and keeps `params` inside `<Suspense>`.
- **Adding or changing examples:** copy the file to `src/blueprints/demos/`, rewrite `@/registry/default/...` imports (`ui` to `@/blueprints/ui`, `hooks` to `@/blueprints/hooks`, `lib/utils` to `@/lib/utils`), add its id to a category in `registry.ts` and a line to the map in `blueprint-loader.tsx`. Props-driven examples (pagination 454-465) get default props in `EXAMPLE_PROPS`.
- **Checks:** after changing a shim or primitive, load every `/blueprints/*` page in a browser and confirm nothing renders `[data-blueprint-error]`.
- **Known gaps:** the slider drag tooltip (`showTooltip`) is accepted but not drawn; Origin's `emblor` tag input is replaced by `lib/emblor.tsx` (React 19); images live in `public/media/`.

## Home page (`/`)

`(marketing)/page.tsx` is an engineering-sheet landing page: the content sits between two vertical hairline rails, each band (`Section`) is closed by a hairline with plus marks where it meets the rails, and `CornerMarks` puts plus / x / star registration marks on card corners (`home/marks.tsx`). Bands, in order, all on `bg-background`: hero (`Hero`, with `HeroCorners` and `HeroColour` beside the headline and `HeroStage` below), Tokens (`TokenScroll`, pinned and scrubbed by scrolling), Library (`LibraryBrowser`), Blueprints (`BlueprintsTeaser`), "Built for agents" (`AgentFigures`), "The loop" (`Process`), and `Closing`. Keep section backgrounds plain; decoration that does nothing gets removed. Why it is AI friendly is the message: skill file, tokens, typed variants, one-way imports, Base UI accessibility. The site chrome is shared: `SiteHeader` (`HeaderBar`, `HeaderTools`) and `SiteFooter` (root layout). Parts live in `_components/home/` and `_components/layout/`:

- `hero-diagram.tsx`: decorative looping blueprint SVG (`aria-hidden`, `currentColor` only). One fixed set of shapes tweens between six stages (avatar, badge, switch, button, card, slider) with CSS transitions on `x/y/width/height/rx`; units are 40 = 1u. Choreography (keep it when editing): guides retract fast, the shape morphs with outer, inner, parts, handles and dimensions each a beat later (follow-through), new guides draw on in a stagger (`Draw` = normalised `pathLength` dash, `Fade` for non-lines), then hold. Structure uses in-out easing, the switch/slider thumb (`alt` pose) uses a small overshoot, and nothing pops. The outer frame strokes a top-to-bottom gradient (lit from top). Add a stage with a row in `STAGES` plus its guides in `Guides`. Text inside stroked groups needs `stroke="none"`. Stays on the first stage under reduced motion.
- `component-tiles.tsx`: built from `DOCS_NAV`, so a new component page appears on the home page automatically. Tiles with a stateless live preview are listed in `LIVE_PREVIEWS`; others get a wireframe. Previews are `inert` and `aria-hidden`, and the title link is stretched over the tile, so there is no interactive element nested in a link.
- Counts in the hero buttons come from `DOCS_NAV` and `BLUEPRINT_COUNT`; never hard-code them.
- The hero diagram is a client component that redraws itself in a loop (8s per scene): the button (frame, face, label) then the switch (8u by 4u track, 3u by 2u thumb sliding end to end). Motion is defined as tokens/utilities, not inline: keyframes `ds-draw`, `ds-fade-in`, `ds-thumb-slide` in `styles/tokens/motion.css`, utilities `animate-draw(-late|-later)`, `animate-fade-in`, `animate-thumb` in `styles/theme.css`. Strokes draw on with one 2000-unit dash (not `pathLength`, which did not take effect). Everything is off under `prefers-reduced-motion`: the loop never starts and the first drawing stays static.
- Testing animations with Puppeteer: a `clip` screenshot restarts CSS animations and shows a half-drawn frame. Use `captureBeyondViewport: false` with the clip, or a plain page screenshot.


- `agent-visuals.tsx`: the SVG illustrations (currentColor, `aria-hidden`, loops from `animate-scan|flow|swap|focus|travel`; keyframes in `tokens/motion.css`, utilities in `theme.css`). SVG fills use the `--ds-color-*` variables, not `--color-*` (the `@theme inline` ones are not emitted as variables). Reduced motion shows the first frame.
- The route, nav label, page titles and image URLs (`public/media/`) say "Blueprints"/"media", never the upstream name: do not name the upstream project in visible copy.


## Install command and registry

The `npx` command on every component page is real. `app/r/[name]/route.ts` serves a shadcn-compatible registry built from the source tree by `app/_lib/registry.ts`:

- `/r/foundation.json`: `lib`, `icons`, `styles` (minus the Origin-only CSS) and the theme hook, with the npm packages they import. `hooks/index.ts` is trimmed to the hooks in `FOUNDATION_FILES`; to ship another hook, add it there.
- `/r/registry.json`: the index of every item without file contents. Blueprints carry `meta` (parts used, words shown) for search.
- `/r/skill.json`: the consumer skill (see agents.md).
- `/r/{slug}.json`: the files of `components/primitives/{slug}` (or `composites/`), plus a dependency on `foundation`. Files keep their `src/…` path through `target`, so the `@/` imports resolve in a project with `@/* -> src/*`.
- Every item is prerendered at build time. New component folders appear automatically; a new top-level folder that components import must be added to `FOUNDATION_DIRS`.
- `registry.ts` reads the source tree with `node:fs`, so it must only run at build time. The site deploys to Cloudflare Workers through OpenNext (see README), where the source tree is not on disk: keep every file read lazy (never at module load), keep the `try/catch` in the route that turns a failed read for an unknown name into a 404, and do not add a runtime code path that needs the filesystem.
- The URL uses `NEXT_PUBLIC_SITE_URL` (default `http://localhost:3000`) for `registryDependencies`, and the browser's origin for the displayed command. Set it in production.
- Verified once with `npx shadcn@latest add {site}/r/button.json` in an empty project: it wrote the files and installed `@base-ui/react` and `tailwind-merge`.

`ComponentPreview` is the stage (faint grid, corner marks); `CodeBlock` has a copy button.

## Component cards and thumbnails

Every component appears as a `ComponentCard` (`_components/library/component-card.tsx`) on the home page (`ComponentTiles`) and the `/components` overview: a line drawing on a faint grid, the name and the description, with corner marks on hover and focus. The whole card is one link (title stretched over it); the drawing is decorative.

The drawings live in `_components/library/component-thumbnails.tsx`, one entry per slug in `THUMBNAILS` (160 x 100 canvas, `currentColor`, solid "ink" parts plus outlines and soft bars; show the signature state, such as the open accordion row or the highlighted menu item). **Adding a component page also means adding its thumbnail**; a missing slug falls back to an empty frame.

The `/blueprints` overview uses the same `ComponentCard`, three to a row from `lg`, one per category (description = example count). Categories without a drawing of their own borrow one through `ALIASES` in `component-thumbnails.tsx` (dropdown -> menu, notification -> toast, otp -> otp-field, radio -> radio-group); add a thumbnail or alias when a new category appears.

## Example code modal and example registry items

Each blueprint card has "View code" on the right of its header (`_components/blueprints/view-code.tsx`). It opens a large `Dialog` with the install command and the source, fetched from `/r/{id}.json` (for example `/r/accordion-01.json`) when the modal opens (so pages do not embed 600 source files). The example file comes first; the shims and helpers it needs from `src/blueprints/` follow as file tabs.

`/r/{category}-{NN}.json` items are built by `exampleItem` in `app/_lib/registry.ts` by following imports: the example and every `src/blueprints/**` file it reaches are the item's files; every primitive it uses (directly or through the `@/components` barrel) becomes a `registryDependencies` entry, plus `foundation`. Images under `public/media/` are not included in installs.

Visible example text must not name the upstream project (no "coss", no upstream URLs); use "this design system" and `example.com`.

New blueprints: copy the file to `src/blueprints/demos/{category}-{NN}.tsx` (next free number in its category, default export `{Category}{NN}`), add the id to its category in `src/blueprints/registry.ts` and to the `BLUEPRINTS` map in `blueprint-loader.tsx`.

## Our own copy and our own blueprints

The gallery must read as our work, not as a copy:
- All visible text inside `src/blueprints/demos/*` is reworded (fictional names such as Maren Holt, Northwind, Lumen; calm plain tone). When adding or editing a blueprint, write fresh copy; never paste upstream wording.
- Images and data are our own, in `public/media/`: generated SVG avatars, theme thumbnails, a contour-line banner, `landscape.svg` (used by the croppers) and `people.json` (the rows the data tables fetch). Do not add upstream photos or point blueprints at upstream URLs. The only upstream-named thing left is the `@origin-space/image-cropper` npm package (a dependency).
- Every category starts with three blueprints of our own, `{category}-01` to `-03`. They are built directly from `@/components` (our primitives and tokens, no raw palette colours) instead of the `@/blueprints/ui` shims. Keep that pattern when adding more: new originals go at the top and shift the numbers.
- The upstream MIT licence notice stays in `src/blueprints/LICENSE.md`; the licence requires it for the code that was adapted.

Blueprint rules learned the hard way:
- In `blueprint-loader.tsx` every `BLUEPRINTS` key must import the file of the same name (`"input-07": import("./demos/input-07")`). Regenerate the map from `registry.ts` instead of editing it by hand, and never run a bulk id rename over it twice.
- A blueprint is shown in a cell about 355px wide (three per row), so never size by viewport breakpoints (`sm:`, `md:`): use `flex-wrap`, `min-w-0`, `basis-*`, or a container (`@container` plus `@md:`). Wide ones get `{ span: 2 | 3 }` in `layout.ts`.
- After adding or changing blueprints, check that nothing spills out of its card (compare each child's bounding box with its card and boxed ancestors) and that every page renders without `[data-blueprint-error]`.
