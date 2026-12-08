import { overlayBackdrop } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const drawerBackdropVariants = createVariants({
  base: `${overlayBackdrop} data-swiping:duration-0`,
  variants: {},
});

export const drawerViewportVariants = createVariants({
  base: "fixed inset-0 flex items-stretch",
  variants: {
    side: {
      left: "justify-start",
      right: "justify-end",
    },
  },
  defaultVariants: { side: "left" },
});

export const drawerPopupVariants = createVariants({
  base: [
    "flex h-full w-full max-w-xs flex-col bg-background text-foreground shadow-popup",
    "overflow-y-auto overscroll-contain outline-none",
    "translate-x-(--drawer-swipe-movement-x) transition-transform duration-slow ease-standard",
    "data-swiping:select-none data-swiping:duration-0",
  ].join(" "),
  variants: {
    side: {
      left: "border-r data-starting-style:-translate-x-full data-ending-style:-translate-x-full",
      right:
        "border-l data-starting-style:translate-x-full data-ending-style:translate-x-full",
    },
  },
  defaultVariants: { side: "left" },
});
