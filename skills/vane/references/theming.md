# Theming Vane

Every visual value is a CSS variable in `src/styles`. Change the token and every
component follows. Never repaint components one at a time.

## The three layers

1. `tokens/palette.css`: raw colours (`--palette-*`). The only place for hex values.
   Tailwind's palette is there too, as `var(--color-teal-700)`.
2. `tokens/colors.css`: meaning per theme (`--ds-color-*`), a light and a dark block.
3. `theme.css`: turns tokens into Tailwind utilities (`bg-primary`).

Radius, shadow, motion, type and layout have a file each in `tokens/`. `get_tokens`
shows the original values; the project's own files are the truth once edited.

## Using colours

Pair a background with its foreground: `bg-surface text-surface-foreground`,
`bg-danger-solid text-danger-foreground`. Secondary text is `text-muted-foreground`
on `bg-background` or `bg-surface`. A pair already works in both themes, so
`dark:` is rarely needed.

## Adding a brand colour

The primary button, ink cards and the switch are made of the `ink` tokens; `primary`
colours checkboxes, radios, sliders, progress and tabs. Change both, in both themes.

```css
/* tokens/palette.css. A Tailwind shade needs no entry: use var(--color-teal-700) below. */
--palette-brand-600: #0f766e;
--palette-brand-700: #115e59;

/* tokens/colors.css, in the light block and again in the dark block */
--ds-color-ink: var(--palette-brand-600);
--ds-color-ink-edge: var(--palette-brand-700);
--ds-color-primary: var(--palette-brand-600);
--ds-color-primary-hover: var(--palette-brand-700);
--ds-color-ring: var(--palette-brand-600);
```

- Text on the colour comes from `--ds-color-ink-foreground` and
  `--ds-color-primary-foreground`. Set both to a dark step if the brand colour is
  light, and keep the contrast at 4.5:1 or more.
- A mid-tone that reads well on white is often too dark on the dark theme: give
  `primary` and `ring` a lighter step there.

## Adding a new role

1. Raw value in `palette.css`: `--palette-info-600: #0369a1;`
2. Role in both blocks of `colors.css`: `--ds-color-info` and `--ds-color-info-foreground`.
3. Bridge in `theme.css`, inside `@theme inline`: `--color-info: var(--ds-color-info);`
   and the same for the foreground.

Now `bg-info text-info-foreground` works. A role added to one theme only breaks the
other.

## Rounding corners

Corners are square by default. Set the scale in `tokens/radius.css`; components read
it, including the inner radius of layered buttons and cards:

```css
--ds-radius-sm: 0.25rem;
--ds-radius-md: 0.5rem;
--ds-radius-lg: 0.75rem;
--ds-radius-xl: 1rem;
```

## Light and dark

`<html data-theme="light|dark">` decides the theme, not the OS setting directly.
Switch it with the hook, which also saves the choice:

```tsx
"use client";

import { useTheme } from "@/hooks";

const { preference, setPreference } = useTheme(); // "light" | "dark" | "system"
```

`preference` is `null` until the page has hydrated: render a neutral state for that
moment. Do not write `data-theme` or its localStorage key yourself.
