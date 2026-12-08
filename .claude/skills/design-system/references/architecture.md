# Architecture

## Layers

| Layer | Path | Purpose | May import |
|---|---|---|---|
| Tokens | `src/styles/tokens/` | Raw + semantic design decisions as CSS variables | nothing |
| Theme bridge | `src/styles/theme.css` | Exposes tokens as Tailwind utilities | tokens |
| Utilities | `src/lib/utils/` | `cn`, `createVariants`, `composeClassName`. Pure TS. | `src/types` |
| Theme | `src/lib/theme/` | Theme constants, DOM helpers, `THEME_SCRIPT` | — |
| Base UI | `@base-ui/react` | Unstyled accessible behaviour; wrapped by our components | — |
| Hooks | `src/hooks/` | Reusable behaviour (state, a11y, media queries) | lib, types |
| Icons | `src/icons/` | SVG icon components | lib, types |
| Primitives | `src/components/primitives/` | One element or one Base UI component, styled | lib, hooks, icons, types, @base-ui/react |
| Composites | `src/components/composites/` | Combinations of primitives with their own API | primitives + above |
| Patterns | `src/components/patterns/` | Opinionated sections and recurring layouts | composites, primitives + above |
| App | `src/app/` | Docs + home site ([docs-site.md](docs-site.md)). Consumes the public API. Never imports `@base-ui/react`. | `@/components`, hooks, icons, lib |

### How to pick a tier
- Renders HTML + token utilities only, or wraps exactly one Base UI component (even multi-part) → **primitive** (button, input, drawer, dialog, toggle-group, popover, tabs).
- Built from 2+ of our components and exposes a single cohesive API → **composite** (theme-switcher, form-field, search-field). `Card` is a primitive: plain markup, no other component inside it.
- Solves a product-level use case, may hold layout decisions → **pattern** (page-header, sidebar-nav, data-table, empty-state, auth-form).
- Only used by the docs site → `src/app/_components/`.

## Token tiers

```
palette (raw)          --palette-neutral-950: #09090b           tokens/palette.css   never used in components
   ↓
semantic (intent)      --ds-color-primary: var(--palette-…)   tokens/colors.css    per theme (light/dark)
   ↓
Tailwind theme         --color-primary: var(--ds-color-…)     theme.css            generates bg-primary, text-primary…
   ↓
component              className="bg-primary"                 *.variants.ts
```

Changing a colour = edit the palette. Re-theming = edit semantic mappings.
Components never change.

## Theming

`<html data-theme="light|dark">` holds the *resolved* theme. The user's
*preference* (`light | dark | system`) lives in `localStorage["ds-theme"]`.

- `src/lib/theme/constants.ts`: `THEMES`, `THEME_PREFERENCES`, defaults, storage key.
- `src/lib/theme/theme-dom.ts`: `readThemePreference`, `resolveTheme`, `applyTheme`, `writeThemePreference`.
- `src/lib/theme/theme-script.ts`: `THEME_SCRIPT`, inlined in `<head>` by the root layout to apply the theme before first paint. Keep it in sync with `theme-dom.ts`.
- `src/hooks/use-theme.ts`: `useTheme()` → `{ preference, setPreference }` (external store, no provider).
- The `dark:` Tailwind variant is bound to `data-theme="dark"`.

To add a theme: add it to `THEMES` and `THEME_PREFERENCES`, then add a
`[data-theme="{name}"]` block defining every semantic token in `tokens/colors.css`
(and `shadow.css` if needed), then add an option in `ThemeSwitcher`.

## Public API

`src/components/index.ts` is the only entry the app (and any future package
consumer) should use. Keeping consumers on the barrel lets us move files
inside the library without breaking callers. If the library is later published as an npm package,
`src/components`, `src/hooks`, `src/icons`, `src/lib`, `src/styles` and `src/types` move as-is.
