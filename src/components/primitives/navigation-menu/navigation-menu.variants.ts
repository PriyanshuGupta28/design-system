import {
  disabledState,
  focusRing,
  focusRingInset,
  popupPositioner,
  popupSurface,
} from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const navigationMenuVariants = createVariants({
  base: "relative",
  variants: {},
});

export const navigationMenuListVariants = createVariants({
  base: "flex items-center gap-1",
  variants: {},
});

/** Top-level button that reveals an item's content; tinted while open. */
export const navigationMenuTriggerVariants = createVariants({
  base: [
    "inline-flex h-9 select-none items-center justify-center gap-1 rounded-md px-3",
    "text-sm font-medium text-foreground",
    "transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:bg-muted data-popup-open:bg-muted",
    focusRing,
    disabledState,
  ].join(" "),
  variants: {},
});

/** Chevron inside the trigger; flips while open. */
export const navigationMenuIconVariants = createVariants({
  base: "inline-flex transition-transform duration-fast ease-standard data-popup-open:rotate-180",
  variants: {},
});

/**
 * An item's panel. Base UI moves it into the shared viewport; it slides in
 * from the side of the previously active trigger.
 */
export const navigationMenuContentVariants = createVariants({
  base: [
    "h-full w-max max-w-(--available-width) p-2",
    "transition duration-normal ease-emphasized",
    "data-starting-style:opacity-0 data-ending-style:opacity-0",
    "data-starting-style:data-[activation-direction=left]:-translate-x-1/2",
    "data-starting-style:data-[activation-direction=right]:translate-x-1/2",
    "data-ending-style:data-[activation-direction=left]:translate-x-1/2",
    "data-ending-style:data-[activation-direction=right]:-translate-x-1/2",
  ].join(" "),
  variants: {},
});

/** Links inside content (and top-level links in the list). */
export const navigationMenuLinkVariants = createVariants({
  base: [
    "flex flex-col justify-center gap-1 rounded-md px-3 py-2 text-sm text-foreground no-underline",
    "transition-colors duration-fast ease-standard",
    "hover:bg-muted data-active:bg-muted data-active:font-medium",
    focusRingInset,
  ].join(" "),
  variants: {},
});

/**
 * Positioner follows the active trigger and resizes to the active content.
 * Its `before:` strip bridges the `sideOffset` gap so hovering into the popup
 * doesn't close it (matches the default `sideOffset` of 8 = `2`).
 */
export const navigationMenuPositionerVariants = createVariants({
  base: [
    popupPositioner,
    "h-(--positioner-height) w-(--positioner-width) max-w-(--available-width)",
    "transition-all duration-normal ease-emphasized data-instant:transition-none",
    "before:absolute",
    "data-[side=bottom]:before:inset-x-0 data-[side=bottom]:before:-top-2 data-[side=bottom]:before:h-2",
    "data-[side=top]:before:inset-x-0 data-[side=top]:before:-bottom-2 data-[side=top]:before:h-2",
    "data-[side=left]:before:inset-y-0 data-[side=left]:before:-right-2 data-[side=left]:before:w-2",
    "data-[side=right]:before:inset-y-0 data-[side=right]:before:-left-2 data-[side=right]:before:w-2",
  ].join(" "),
  variants: {},
});

/**
 * The floating panel. Uses `popupSurface`, but its own animation instead of
 * `popupAnimation`: it must also transition width/height between contents.
 */
export const navigationMenuPopupVariants = createVariants({
  base: [
    popupSurface,
    "relative h-(--popup-height) w-(--popup-width) origin-(--transform-origin)",
    "transition-all duration-normal ease-emphasized",
    "data-starting-style:scale-95 data-starting-style:opacity-0",
    "data-ending-style:scale-95 data-ending-style:opacity-0",
  ].join(" "),
  variants: {},
});

/** Clips the content while it slides between items. */
export const navigationMenuViewportVariants = createVariants({
  base: "relative size-full overflow-hidden",
  variants: {},
});
