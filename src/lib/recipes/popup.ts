/**
 * Floating surfaces: Popover, Menu, Select, Combobox, Autocomplete,
 * Tooltip, PreviewCard, NavigationMenu, ContextMenu, Menubar.
 */

/** The panel: the plain page background, no gradient, so the lit row highlight is the only light. Pair with `popupAnimation`. */
export const popupSurface =
  "rounded-lg border border-border bg-background text-foreground shadow-popup outline-none";

/** Same surface at modal scale (Dialog, AlertDialog). Pair with its own padding. */
export const modalSurface =
  "rounded-xl border border-border bg-background text-foreground shadow-popup outline-none";

/** Grow/fade from the anchor. Uses Base UI's --transform-origin and enter/exit attributes. */
export const popupAnimation = [
  "origin-(--transform-origin) transition duration-fast ease-standard",
  "data-starting-style:scale-95 data-starting-style:opacity-0",
  "data-ending-style:scale-95 data-ending-style:opacity-0",
  "data-instant:transition-none",
].join(" ");

/** Positioner wrapper (Base UI positions it; we only make sure it isn't clipped). */
export const popupPositioner = "z-50 outline-none";

/** Scrollable list popups (Menu, Select, Combobox) cap their height at the space available. */
export const popupList = "max-h-(--available-height) overflow-y-auto p-1";

/** Rows inside list popups. Base UI moves `data-highlighted` with the keyboard/pointer. */
export const popupItem = [
  "relative flex cursor-default select-none items-center gap-2 rounded-md px-2.5 py-1.5 text-sm outline-none",
  // The highlighted row is lit like a secondary button: grey face, light from above.
  "data-highlighted:bg-secondary data-highlighted:bg-secondary-sheen data-highlighted:text-secondary-foreground",
  "data-disabled:pointer-events-none data-disabled:opacity-50",
].join(" ");

/** Group labels inside list popups. */
export const popupLabel = "px-2 py-1.5 text-xs font-medium text-muted-foreground";

/** Divider inside list popups. */
export const popupSeparator = "-mx-1 my-1 h-px bg-border";

/** Modal backdrops (Dialog, AlertDialog, Drawer). */
export const overlayBackdrop = [
  "fixed inset-0 bg-overlay transition-opacity duration-normal ease-standard",
  "data-starting-style:opacity-0 data-ending-style:opacity-0",
  // Base UI: on iOS 26+ Safari the backdrop must be absolute to cover the visual viewport.
  "supports-[-webkit-touch-callout:none]:absolute",
].join(" ");
