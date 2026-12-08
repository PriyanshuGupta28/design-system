import { focusRing, focusRingInset, popupSurface } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

/** Fixed bottom-right stack; the newest toast (first in the list) sits at the bottom. */
export const toastViewportVariants = createVariants({
  base: [
    "fixed right-4 bottom-4 left-4 z-50 flex flex-col-reverse gap-2 outline-none",
    "sm:left-auto sm:w-sm",
  ].join(" "),
  variants: {},
});

/**
 * Slides up on enter, fades out on exit, follows the pointer while swiped
 * (Base UI's --toast-swipe-movement-* variables) and leaves in the swipe direction.
 * While swiping Base UI moves the toast with an inline transform, so the
 * `translate` offset is switched off to avoid doubling it.
 */
export const toastVariants = createVariants({
  base: [
    popupSurface,
    "relative w-full p-4 select-none",
    // Danger toasts get a faint red edge; every other type is told apart by its icon.
    "data-[type=danger]:border-danger/40 data-[type=error]:border-danger/40",
    "translate-x-(--toast-swipe-movement-x) translate-y-(--toast-swipe-movement-y)",
    "transition duration-normal ease-emphasized",
    "data-swiping:translate-none",
    "data-starting-style:translate-y-full data-starting-style:opacity-0",
    "data-ending-style:opacity-0",
    "data-ending-style:data-[swipe-direction=right]:translate-x-full",
    "data-ending-style:data-[swipe-direction=left]:-translate-x-full",
    "data-ending-style:data-[swipe-direction=down]:translate-y-full",
    "data-ending-style:data-[swipe-direction=up]:-translate-y-full",
    // Toasts over the provider's `limit` stay mounted (inert) until older ones close.
    "data-limited:hidden",
    focusRing,
  ].join(" "),
  variants: {},
});

export const toastContentVariants = createVariants({
  base: "flex items-start gap-3",
  variants: {},
});

/**
 * Leading status icon. Colour comes from the toast's `type`:
 * success | warning | danger (alias error) | loading. A plain toast has no icon.
 */
export const toastIconVariants = createVariants({
  base: "mt-0.5 flex size-4 shrink-0 items-center justify-center [&>svg]:size-4",
  variants: {
    type: {
      success: "text-success",
      warning: "text-warning",
      danger: "text-danger",
      // `loading` doubles as the neutral tone (spinner and the plain info icon).
      loading: "text-muted-foreground",
    },
  },
});

export const toastTitleVariants = createVariants({
  base: "text-sm font-semibold",
  variants: {},
});

export const toastDescriptionVariants = createVariants({
  base: "text-sm text-muted-foreground",
  variants: {},
});

export const toastActionVariants = createVariants({
  base: [
    // A small secondary button: grey face, light from above, more light on hover.
    "inline-flex h-8 shrink-0 items-center justify-center rounded-md border border-secondary-edge px-3",
    "bg-secondary bg-secondary-sheen text-sm font-medium text-secondary-foreground",
    "transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:bg-secondary-sheen-hover",
    focusRingInset,
  ].join(" "),
  variants: {},
});

export const toastCloseVariants = createVariants({
  base: [
    "inline-flex size-6 shrink-0 items-center justify-center rounded-sm",
    "text-muted-foreground transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:bg-muted hover:not-data-disabled:text-foreground",
    focusRingInset,
  ].join(" "),
  variants: {},
});
