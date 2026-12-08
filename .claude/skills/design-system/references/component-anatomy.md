# Component anatomy

Reference implementations:
- `primitives/button/`: Base UI wrapper with three visual layers (frame, face, label span), `ButtonLink`, `"use client"` (see SKILL rule 5)
- `primitives/drawer/`: Base UI wrapper, multiple parts, context for a root prop (`"use client"`)
- `primitives/toggle-group/`: Base UI wrapper, two related components in one folder
- `composites/theme-switcher/`: composite built from primitives, a hook and icons

Wrapping Base UI? Read [base-ui.md](base-ui.md) first. The templates below
are for a **plain-HTML** primitive. For a Base UI wrapper, swap
`ComponentPropsWithRef<"span">` for `Base{Name}.Props` and `{name}Variants({...})`
for `composeClassName({name}Variants({...}), className)`.

```
src/components/{tier}/{name}/
├── {name}.tsx            # component(s). Required.
├── {name}.variants.ts    # createVariants(...). Required if it has visual variants.
├── {name}.types.ts       # props & public types. Required.
├── {name}-{part}.tsx     # sub-components for compound APIs (optional)
├── use-{name}.ts         # component-private hook (optional; shared hooks go in src/hooks)
├── {name}.test.tsx       # tests (when a runner is added)
└── index.ts              # public exports of this component. Required.
```

## Templates

### `{name}.variants.ts`
```ts
import { createVariants } from "@/lib/utils";

export const badgeVariants = createVariants({
  base: "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
  variants: {
    tone: {
      neutral: "bg-muted text-muted-foreground",
      success: "bg-success text-success-foreground",
      warning: "bg-warning text-warning-foreground",
      danger: "bg-danger text-danger-foreground",
    },
  },
  defaultVariants: { tone: "neutral" },
});
```

### `{name}.types.ts`
```ts
import type { ComponentPropsWithRef } from "react";

import type { VariantProps } from "@/lib/utils";

import type { badgeVariants } from "./badge.variants";

export type BadgeVariantProps = VariantProps<typeof badgeVariants>;

export interface BadgeProps extends ComponentPropsWithRef<"span">, BadgeVariantProps {}
```

### `{name}.tsx`
```tsx
import type { BadgeProps } from "./badge.types";
import { badgeVariants } from "./badge.variants";

/** Short status label. */
export function Badge({ tone, className, ref, ...props }: BadgeProps) {
  return (
    <span
      ref={ref}
      data-slot="badge"
      className={badgeVariants({ tone, className })}
      {...props}
    />
  );
}
```

### `index.ts`
```ts
export { Badge } from "./badge";
export { badgeVariants } from "./badge.variants";
export type { BadgeProps, BadgeVariantProps } from "./badge.types";
```

Then in the tier barrel (`src/components/primitives/index.ts`):
```ts
export * from "./badge";
```

## Component API rules

- Named function export, no `default`, no `forwardRef` (React 19 and Base UI pass `ref` as a prop).
- Spread `...props` onto the root element. Merge `className` via the variants function / `cn()` (plain HTML) or `composeClassName()` (Base UI).
- Root element gets `data-slot="{name}"`; sub-parts get `data-slot="{name}-{part}"`.
- Visual state via Base UI data attributes (`data-pressed`, `data-open`…) or `aria-*`, not extra classes passed by consumers.
- Interactive elements forward `disabled`. Prefer Base UI parts over hand-rolled behaviour.
- Compound components (`Card`, `CardHeader`, `CardTitle`…, see `primitives/card`) live in one folder,
  each part in `{name}-{part}.tsx` or together in `{name}.tsx` if small.
- Controlled + uncontrolled support for stateful components:
  `value`/`defaultValue`/`onValueChange`.
- One JSDoc line above each exported component, with an `@example` for non-obvious usage.
- `"use client"` only in the file that needs it. Keep server-safe parts separate.

## Class merging

`cn()` (and therefore `createVariants` and `composeClassName`) uses
`tailwind-merge`, so the **last class wins**. A consumer `className` overrides
a variant's conflicting class, e.g. `<Button className="px-8">` replaces
`px-4`. `tailwind-merge` is configured in `src/lib/utils/cn.ts` with our custom
theme names (`h-header`, `w-sidebar`, `max-w-content`, `duration-fast`,
`ease-standard`…). When you add a `--spacing-*`, `--container-*` or `--ease-*`
token or a custom `@utility` in `theme.css`, register its name there too.
Colour, radius and shadow tokens need no registration.
