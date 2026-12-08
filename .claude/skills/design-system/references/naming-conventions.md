# Naming conventions

## Files & folders

| Thing | Convention | Example |
|---|---|---|
| Folders | kebab-case | `dropdown-menu/`, `form-field/` |
| Component file | kebab-case `.tsx` | `dropdown-menu.tsx` |
| Variants file | `{name}.variants.ts` | `button.variants.ts` |
| Types file | `{name}.types.ts` | `button.types.ts` |
| Sub-component file | `{name}-{part}.tsx` | `card-header.tsx` |
| Hook file | `use-{name}.ts` | `use-media-query.ts` |
| Icon file | `{name}-icon.tsx` | `chevron-down-icon.tsx` |
| Util file | kebab-case `.ts` | `create-variants.ts` |
| Constants file | kebab-case `.ts` | `theme.ts` |
| Barrel | `index.ts` | — |
| Test (when added) | `{name}.test.tsx` next to source | `button.test.tsx` |
| Story/demo (when added) | `{name}.stories.tsx` next to source | `button.stories.tsx` |
| Next.js special files | as Next requires | `page.tsx`, `layout.tsx`, `loading.tsx`, `proxy.ts` |
| Route group | `(purpose)` | `(marketing)`, `(docs)` |
| App-private folders | `_name` | `_components/`, `_config/` |
| App config file | kebab-case `.ts`, SCREAMING exports | `docs-navigation.ts` → `DOCS_NAV` |

## Code identifiers

| Thing | Convention | Example |
|---|---|---|
| Component | PascalCase, named export (no default) | `export function DropdownMenu` |
| Sub-component | Parent prefix | `CardHeader`, `CardTitle`, `CardContent` |
| Props interface | `{Component}Props` | `ButtonProps` |
| Variant function | `{component}Variants` | `buttonVariants` |
| Variant props type | `{Component}VariantProps` | `ButtonVariantProps` |
| Hook | `use{Name}` | `useMediaQuery` |
| Icon | `{Name}Icon` | `ChevronDownIcon` |
| Function / variable | camelCase | `createVariants`, `isOpen` |
| Constant | SCREAMING_SNAKE_CASE | `DEFAULT_THEME`, `THEMES`, `DOCS_NAV` |
| Base UI import alias | `Base{Name}` | `import { Drawer as BaseDrawer } from "@base-ui/react/drawer"` |
| Multi-part component parts | `{Parent}{Part}` | `DrawerTrigger`, `DrawerContent`, `ToggleGroupItem` |
| Docs page sections | `SECTIONS` object, ids kebab-case | `{ preview: { id: "preview", title: "Preview" } }` |
| Type / interface | PascalCase, no `I`/`T` prefix | `Theme`, `ControlSize` |
| Boolean props | `is`/`has` not needed for HTML-like props | `disabled`, `loading`, `open` |
| Event props | `on{Event}` | `onOpenChange`, `onValueChange` |
| Controlled pair | `value`/`defaultValue`/`onValueChange`, `open`/`defaultOpen`/`onOpenChange` | — |

Only Next.js route files (`page.tsx`, `layout.tsx`, …) use `export default`.

## Variant & prop values

- Emphasis: `variant`: `primary | secondary | outline | ghost | danger` (use the subset that applies, e.g. Toggle is `ghost | outline`)
- Size: `size`: `sm | md | lg` (+ `icon` for square buttons). Never `small`/`large`/`xs2`.
- Status/tone: `tone`: `neutral | success | warning | danger`
- Keep these names identical across components.

## CSS

| Thing | Convention | Example |
|---|---|---|
| Palette token | `--palette-{hue}-{step}` | `--palette-neutral-200` |
| Translucent palette | `--palette-{hue}-{step}-a{alpha}` | `--palette-neutral-950-a40` |
| Layout token | `--ds-layout-{name}` | `--ds-layout-header-height` |
| Semantic token | `--ds-{category}-{role}[-{state}]` | `--ds-color-primary-hover` |
| On-colour token | `--ds-color-{role}-foreground` | `--ds-color-danger-foreground` |
| Tailwind theme var | Tailwind namespace + role | `--color-primary`, `--radius-md` |
| Data attribute hooks | `data-slot="{name}[-{part}]"`; state attributes come from Base UI | `data-slot="drawer-content"`, `data-pressed`, `data-open` |

## Import order (blank line between groups)

1. `react`, `next/*`, `@base-ui/react/*`, other external packages
2. `@/…` aliases (components → hooks → icons → lib)
3. Relative (`./…`)
4. Side-effect CSS imports last

Use `import type` for type-only imports.
