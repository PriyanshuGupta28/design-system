# Wrapping Base UI

Base UI (`@base-ui/react`) supplies behaviour and accessibility: keyboard
handling, focus management, ARIA and state. It ships **no styles**. We add
tokens and variants on top. Only `src/components/**` may import it.

**Docs are bundled with the package.** Read them before wrapping a component.
They override anything you remember:
- Overview: `node_modules/@base-ui/react/docs/index.md`
- Components: `node_modules/@base-ui/react/docs/react/components/{name}.md`
- Handbook: `node_modules/@base-ui/react/docs/react/handbook/{styling,composition,typescript,animation,forms}.md`

The package was renamed from `@base-ui-components/react`. Always import from `@base-ui/react/{name}`.

## Wrapper rules

1. **Import per component**, aliased with a `Base` prefix:
   `import { Toggle as BaseToggle } from "@base-ui/react/toggle";`
2. **Props come from Base UI's namespace types**, extended with our variant props:
   ```ts
   export interface ToggleGroupItemProps extends BaseToggle.Props, ToggleGroupItemVariantProps {}
   ```
   Multi-part components use the part type, e.g. `BaseDrawer.Popup.Props`.
3. **className may be a function** of Base UI state. Always merge with
   `composeClassName(variants({...}), className)` from `@/lib/utils`.
   Never use `cn()` on a Base UI `className` prop.
4. **Spread `...props` last** so consumers can override `aria-*`, `render`, handlers.
5. **Add `data-slot="{name}"`** (and `data-slot="{name}-{part}"` on parts).
6. **Style states with Base UI data attributes**, not JS:
   `data-pressed:`, `data-disabled:`, `data-checked:`, `data-open`/`data-popup-open`,
   `data-highlighted:`, `data-starting-style:`/`data-ending-style:` (enter/exit animation),
   `data-swiping:`. Use `hover:not-data-disabled:` for hover styles.
   Use `data-disabled:` rather than `disabled:`: with `focusableWhenDisabled`, Base UI leaves the native `disabled` attribute off.
7. **Composition via `render`**, never by nesting interactive elements:
   `<DrawerTrigger render={<Button variant="ghost" size="icon" />} aria-label="Open menu">`.
   Anything passed to `render` must spread props onto its DOM node and accept
   `ref`. All our components do.
   **Base UI joins the two parts' classNames by concatenation, without
   tailwind-merge**, so a conflict is decided by CSS order, not by our rule. Parts
   that are designed to be combined must use the same layout classes:
   `Fieldset` and `RadioGroup`/`CheckboxGroup` all use `flex flex-col gap-3`.
   `data-slot` takes the rendered element's value, e.g. `data-slot="button"` on a
   `MenuTrigger render={<Button/>}`.
8. **Multi-part components:** export one function per meaningful part
   (`Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerTitle`…). Hide plumbing
   (Portal, Backdrop, Viewport) inside a `…Content` part. Use React context
   only when a child needs a root prop (Drawer's `side`); that file then
   needs `"use client"`.
   **A wrapper that wraps or restructures its `children` and can be a `render`
   target must be `"use client"`.** Base UI hands the trigger's children to the
   rendered element at client render time. A server-rendered wrapper only ever
   sees empty children, and that wrapper's output replaces the label.
9. **Use the shared recipes** from `@/lib/recipes` for anything that already
   has one: `popupSurface` + `popupAnimation` (every floating panel),
   `popupPositioner`, `popupList`, `popupItem`, `popupLabel`, `popupSeparator`,
   `overlayBackdrop` (modal backdrops), `controlBase` + `controlSizes`
   (text-entry controls, sizes `sm | md | lg`), `focusRing`/`focusRingInset`,
   `disabledState`, `controlSurface` (fixed-width control, e.g. OTP slot),
   `focusRingWithin` (focusable element is nested, e.g. a slider thumb).
10. **Popups hide Portal + Positioner inside a `{Name}Content` part.** The Content
   props are the Popup props plus positioning props forwarded to the
   Positioner (`side`, `align`, `sideOffset` (default 4 or 8), `alignOffset`, plus
   `collisionPadding` etc. as needed):
   ```tsx
   export function PopoverContent({ side, align, sideOffset = 8, alignOffset, className, ...props }: PopoverContentProps) {
     return (
       <BasePopover.Portal>
         <BasePopover.Positioner side={side} align={align} sideOffset={sideOffset} alignOffset={alignOffset} className={popupPositioner}>
           <BasePopover.Popup className={composeClassName(popoverContentVariants(), className)} {...props} />
         </BasePopover.Positioner>
       </BasePopover.Portal>
     );
   }
   ```
   Modal popups (Dialog, AlertDialog) put the Backdrop inside Content too.
11. **Icons for indicators come from `@/icons`** (`CheckIcon`, `ChevronDownIcon`,
   `ChevronsUpDownIcon`, `MinusIcon`, `PlusIcon`, `CircleIcon`, `CloseIcon`…).
   Never inline SVGs in a component.
12. **Defaults that improve accessibility belong in the wrapper**, e.g. Button
   sets `focusableWhenDisabled` while `loading`.

## Global setup (already done; don't remove)

- `app/layout.tsx` wraps the page in `<div className="isolate …">`, so portaled
  popups get their own stacking context.
- `styles/base.css` sets `body { position: relative }` for iOS 26+ Safari backdrops.
- Popup backdrops add `supports-[-webkit-touch-callout:none]:absolute`.

## Current wrappers

All are primitives in `src/components/primitives/{folder}/`, built on
`@base-ui/react/{folder}`, except where noted.

| Folder | Exports (components) | Notes |
|---|---|---|
| accordion | Accordion, AccordionItem, AccordionTrigger, AccordionContent | Trigger includes Header + chevron |
| alert-dialog | AlertDialog, AlertDialogTrigger, AlertDialogContent, AlertDialogTitle, AlertDialogDescription, AlertDialogClose | Content = Portal+Backdrop+Viewport+Popup |
| autocomplete | Autocomplete, AutocompleteInput, …Trigger, …Clear, …Value, …Content, …List, …Item, …Empty, …Status, …Group, …GroupLabel, …Collection, …Separator; `useAutocompleteFilter` | |
| avatar | Avatar, AvatarImage, AvatarFallback | size sm/md/lg |
| button | Button, ButtonLink | Primary = black "ink" button (frame + face + label span in one `<button>`). `focusableWhenDisabled` while loading. `"use client"`. `ButtonLink` is an `<a>` with the same look; pass `render={<Link />}` for next/link |
| checkbox | Checkbox | Indicator built in (check / minus) |
| checkbox-group | CheckboxGroup | |
| collapsible | Collapsible, CollapsibleTrigger, CollapsibleContent | |
| combobox | Combobox, ComboboxInput, …Label, …Trigger, …Clear, …Value, …Chips, …Chip, …ChipsInput, …Content, …List, …Item, …Empty, …Status, …Group, …GroupLabel, …Collection, …Separator; `useComboboxFilter` | |
| context-menu | ContextMenu, ContextMenuTrigger, …Content, …Item, …LinkItem, …Group, …GroupLabel, …Separator, …CheckboxItem, …RadioGroup, …RadioItem, …Submenu, …SubmenuTrigger, …SubmenuContent | ContextMenuItem `tone="neutral" \| "danger"` |
| dialog | Dialog, DialogTrigger, DialogContent, DialogTitle, DialogDescription, DialogClose | |
| drawer | Drawer, DrawerTrigger, DrawerContent, DrawerTitle, DrawerDescription, DrawerClose | `"use client"` (side context) |
| field | Field, FieldLabel, FieldDescription, FieldError, FieldItem, FieldValidity | Input/Select/etc. are field-aware |
| fieldset | Fieldset, FieldsetLegend | |
| form | Form | |
| input | Input | size sm/md/lg |
| menu | Menu, MenuTrigger, MenuContent, MenuItem, MenuLinkItem, MenuGroup, MenuGroupLabel, MenuSeparator, MenuCheckboxItem, MenuRadioGroup, MenuRadioItem, MenuSubmenu, MenuSubmenuTrigger, MenuSubmenuContent; `createMenuHandle` | MenuItem `tone="neutral" \| "danger"` |
| menubar | Menubar, MenubarTrigger | Items are `Menu` parts |
| meter | Meter, MeterLabel, MeterValue | Track/indicator built in |
| navigation-menu | NavigationMenu, …List, …Item, …Trigger, …Icon, …Content, …Link, …Viewport | Render Viewport once after the list |
| number-field | NumberField, …Group, …Input, …Decrement, …Increment, …ScrubArea, …ScrubAreaCursor | `"use client"` (size context) |
| otp-field | OtpField, OtpFieldInput, OtpFieldSeparator | `"use client"` (size context) |
| popover | Popover, PopoverTrigger, PopoverContent, PopoverTitle, PopoverDescription, PopoverClose | |
| preview-card | PreviewCard, PreviewCardTrigger, PreviewCardContent | |
| progress | Progress, ProgressLabel, ProgressValue | `value={null}` = indeterminate |
| radio-group | RadioGroup, RadioGroupItem | Uses `radio` + `radio-group` |
| scroll-area | ScrollArea, ScrollAreaScrollbar | orientation vertical/horizontal/both |
| select | Select, SelectLabel, SelectTrigger, SelectValue, SelectContent, SelectItem, SelectGroup, SelectGroupLabel, SelectSeparator | |
| separator | Separator | |
| slider | Slider, SliderLabel, SliderValue | One thumb per value |
| switch | Switch | Thumb built in |
| tabs | Tabs, TabsList, TabsTab, TabsIndicator, TabsPanel | Active tab = `data-active` |
| toast | ToastProvider, ToastViewport, ToastList, Toast, ToastContent, ToastTitle, ToastDescription, ToastAction, ToastClose; `useToastManager`, `createToastManager` | Provider + Viewport in layout when used; border tinted by `type` (success/warning/danger) |
| toggle | Toggle | variant ghost/outline, size sm/md/lg. Client component: lit construction (frame > face > label) when pressed |
| *(not Base UI)* badge, textarea, table, breadcrumb, pagination | Badge; Textarea; Table + parts; Breadcrumb + parts; Pagination + parts | Plain markup (Server Components). Badge variants default/secondary/outline/success/warning/danger |
| *(not Base UI)* card | Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter | variant default/ink/outline, size sm/md/lg, `as`. Server component |
| toggle-group | ToggleGroup, ToggleGroupItem | |
| toolbar | Toolbar, ToolbarGroup, ToolbarButton, ToolbarLink, ToolbarSeparator, ToolbarInput | |
| tooltip | TooltipProvider, Tooltip, TooltipTrigger, TooltipContent | |
| *(composite)* theme-switcher | ThemeSwitcher | Composes ToggleGroup |

Deliberately not wrapped (add when needed): Arrow parts (Base UI's are inline
SVG), modal Backdrops on Popover/Menu/Select, multi-trigger Viewports on
Popover/Tooltip/PreviewCard, Menu filtering (Base UI preview API),
Combobox/Autocomplete `Row`, anchored toasts.

Keep this table updated when you add or change a wrapper.
