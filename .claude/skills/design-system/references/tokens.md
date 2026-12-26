# Tokens

## Files

| File | Holds | Tailwind utilities |
|---|---|---|
| `tokens/palette.css` | `--palette-*` raw colours | none (intentionally) |
| Tailwind's own theme | `--color-{hue}-{step}`, 26 hues | `bg-teal-600` …: for apps and blueprints, never in library components |
| `tokens/colors.css` | `--ds-color-*` semantic colours, light + dark | `bg-*`, `text-*`, `border-*`, `outline-*`, `ring-*`, `fill-*` … |
| `tokens/radius.css` | `--ds-radius-*` | `rounded-*` |
| `tokens/shadow.css` | `--ds-shadow-*` (per theme) | `shadow-*` |
| `tokens/motion.css` | `--ds-duration-*`, `--ds-ease-*` (zeroed for reduced motion) | `duration-fast/normal/slow`, `ease-standard/emphasized` |
| `tokens/typography.css` | `--ds-font-*` | `font-sans`, `font-mono` |
| `tokens/effects.css` | `--ds-effect-*` gradients built from palette variables (lit-from-top light and side rim per material: ink, danger, secondary; secondary has a dark-theme override) | `bg-{ink,danger,secondary}-{sheen,sheen-hover,rim}`. New `bg-image` names must also be registered in `lib/utils/cn.ts` |
| `tokens/layout.css` | `--ds-layout-*` page chrome sizes | `h-header`, `top-header`, `h-below-header`, `w-sidebar`, `w-toc`, `max-w-content`, `max-w-page` |
| `theme.css` | `@theme inline` mapping + `dark` variant + custom utilities | — |

Spacing, font sizes, line heights and breakpoints use Tailwind's default
scales (`p-4`, `text-sm`, `md:`). Override them in `theme.css` only when
the design calls for a custom scale.

## Available semantic colours

`background`, `foreground`, `surface`, `surface-foreground`, `muted`,
`muted-foreground`, `primary`, `primary-hover`, `primary-foreground`,
`secondary`, `secondary-edge`, `secondary-foreground`, `danger`,
`danger-solid`, `danger-edge`, `danger-foreground`, `success`, `success-foreground`,
`warning`, `warning-foreground`, `border`, `input`, `ring`, `overlay` (modal backdrops),
`ink`, `ink-foreground` (the black primary-button material),
plus `transparent`, `current`.

Pairing rule: text on `bg-{role}` uses `text-{role}-foreground`.

## Adding a colour token (3 steps)

1. **Palette** (only if a new raw colour is needed): `tokens/palette.css`
   → `--palette-info-600: #0284c7;`
2. **Semantic**, in both theme blocks of `tokens/colors.css`:
   ```css
   :root, [data-theme="light"] { --ds-color-info: var(--palette-info-600); --ds-color-info-foreground: var(--palette-neutral-0); }
   [data-theme="dark"]          { --ds-color-info: var(--palette-info-400); --ds-color-info-foreground: var(--palette-neutral-950); }
   ```
3. **Bridge** in `theme.css` inside `@theme inline`:
   ```css
   --color-info: var(--ds-color-info);
   --color-info-foreground: var(--ds-color-info-foreground);
   ```
Now `bg-info text-info-foreground` works.

Translucent colours (overlays, light on dark) are palette entries too:
`--palette-neutral-950-a40: rgb(9 9 11 / 0.4)`, `--palette-white-a45`.

**Gradients** are built only in `tokens/effects.css` from palette variables
(never raw colours), then mapped in `theme.css` under `--background-image-*`
to get `bg-*` utilities. Components only use those utilities.

Adding a `--spacing-*`, `--container-*`, `--ease-*`, `--radius-*` or
`--background-image-*` theme key or a custom `@utility`? Register the name in
`src/lib/utils/cn.ts` too. **A `--background-image-*` name that isn't
registered is mistaken for a colour and silently deletes the element's
`bg-{colour}` class.**

`--radius-md-inner` (`max(0, radius - 1px)`; radii are `0` by default, see tokens/radius.css) is for a layer inside a 1px ring, so nested
corners stay concentric. `--radius-md-inset` (`max(0, radius - 3px)`) is for a segment inside a
`rounded-md border p-0.5` container (ToggleGroup items). Don't use `rounded-sm` there: it is half
of `md`, so it looks too square as soon as the theme is rounded.

Layout tokens map to Tailwind's `--spacing-*` namespace (for `h-*`, `w-*`,
`top-*`…) or its `--container-*` namespace (for `max-w-*`) in `theme.css`.

Non-colour tokens: same pattern without the palette step: define
`--ds-{category}-{name}` in its token file, then map it to the matching Tailwind
namespace (`--radius-*`, `--shadow-*`, `--ease-*`, `--font-*`, `--text-*`, `--spacing-*`) in `theme.css`.

## Don'ts

- Don't reference `--palette-*` from components or `theme.css`.
- Don't add a token used by one component only. Use an existing token or justify a new semantic role.
- Don't name tokens after appearance (`--ds-color-blue`). Name them after intent (`--ds-color-info`).

## Lit surfaces beyond the button (card, toggle, OTP)

- **Card** uses `surface` (face), `surface-edge` (top and bottom hairline, both themes), `bg-surface-glow`, `bg-surface-rim`, and for the ink variant `bg-ink-glow` + `bg-ink-rim`. Glows use a fixed-size origin (`--ds-effect-glow-origin`) because cards vary in height; buttons use the percentage-based `--ds-effect-light-origin`.
- **Padding** is one CSS variable, `--card-padding`, set by `size`; the face pads and spaces by it. Never hard-code padding on card parts.
- **Toggle** is quiet when off and wears the secondary material (`secondary-edge`, `bg-secondary-sheen`, `bg-secondary-rim`) when pressed. Its frame is a 1px border box in both states, so pressing never shifts layout.
- **OTP slots** use `shadow-well` (`--ds-shadow-well`): shade inside the top, light on the bottom lip. Filled slots use `bg-surface`.
- New radius `xl-inner` (`--ds-radius-xl-inner`); `surface-edge`, `ink-glow`, `surface-glow`, `surface-rim` are registered in `lib/utils/cn.ts`.

## Floating surfaces (menus, popovers, dialogs, toasts)

- `popupSurface` / `modalSurface` (in `lib/recipes/popup.ts`) are the one panel look: the plain `bg-background` (no gradient: the lit row highlight must be the only light), a hairline `border-border` and `shadow-popup` (a light top edge, contact shadow, soft drop). Never write a one-off panel surface.
- `popupItem` rows (Menu, ContextMenu, Menubar, Select, Combobox, Autocomplete) light up on `data-highlighted` like a secondary button (`bg-secondary` + `bg-secondary-sheen`). Danger rows (`tone="danger"`) rest in `text-danger` and light up like the danger button (`bg-danger-solid` + `bg-danger-sheen`).
- Toast: status shows as an icon (`ToastIcon`: success, warning, danger/error, loading, otherwise info), not a coloured border. `toastManager.promise(p, { loading, success, error })` updates one toast in place; Base UI sets its `type` to `loading`, `success` or `error`.
- Dialog, AlertDialog and Drawer use the same plain surface. Gradients (`*-glow`) are only for Card, Button and form surfaces, never for popups or modals.

## Thumbs (Slider, Switch)

The Slider uses the `thumbPill` recipe (`lib/recipes/thumb.ts`): a wide, low pill in the `primary` ink colour with a `border-background` ring, `shadow-thumb` and a short grip line (`::after`) in the middle. Slider thumb is `h-5 w-8` (upright when vertical) and must be a positioned element (Base UI already positions it). The Switch is deliberately simpler and inverts when toggled: off = black track (`bg-ink`) with a white thumb (`bg-ink-foreground`); on = white track with a 1px outer ring (box-shadow, not a border, so the thumb keeps its margin) and a black thumb. Thumb is a single solid `h-4 w-6` pill in an `h-6 w-11` track, with no ring, outline or grip line. Ink tokens are theme-constant, so it looks the same in light and dark.
