import {
  controlBase,
  controlSizes,
  disabledState,
  focusRingInset,
} from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const toolbarVariants = createVariants({
  base: [
    "flex items-center gap-1 rounded-md border bg-background p-1",
    "data-[orientation=vertical]:flex-col",
  ].join(" "),
  variants: {},
});

export const toolbarGroupVariants = createVariants({
  base: "flex items-center gap-1 data-[orientation=vertical]:flex-col",
  variants: {},
});

/** Buttons and links. Also tinted when pressed (Toggle) or when their popup is open (Menu, Popover). */
export const toolbarButtonVariants = createVariants({
  base: [
    "inline-flex shrink-0 select-none items-center justify-center gap-2 rounded-sm",
    "text-foreground no-underline transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:bg-muted data-pressed:bg-muted data-popup-open:bg-muted",
    focusRingInset,
    disabledState,
  ].join(" "),
  variants: {
    size: {
      sm: "h-7 min-w-7 px-1.5 text-xs",
      md: "h-8 min-w-8 px-2 text-sm",
    },
  },
  defaultVariants: { size: "md" },
});

/** Separator runs across the toolbar: vertical in a horizontal toolbar and vice versa. */
export const toolbarSeparatorVariants = createVariants({
  base: [
    "shrink-0 bg-border",
    "data-[orientation=vertical]:mx-1 data-[orientation=vertical]:h-5 data-[orientation=vertical]:w-px",
    "data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-5",
  ].join(" "),
  variants: {},
});

export const toolbarInputVariants = createVariants({
  base: `${controlBase} ${controlSizes.sm}`,
  variants: {},
});
