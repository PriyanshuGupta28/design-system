import { focusRingInset } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const scrollAreaVariants = createVariants({
  base: "relative overflow-hidden",
  variants: {},
});

export const scrollAreaViewportVariants = createVariants({
  base: `size-full overscroll-contain outline-none ${focusRingInset}`,
  variants: {},
});

/** Fades in while the pointer is over the area or while it scrolls. Base UI positions it. */
export const scrollAreaScrollbarVariants = createVariants({
  base: [
    "flex touch-none select-none p-0.5",
    "pointer-events-none opacity-0 transition-opacity duration-normal ease-standard",
    "data-hovering:pointer-events-auto data-hovering:opacity-100",
    "data-scrolling:pointer-events-auto data-scrolling:opacity-100 data-scrolling:duration-0",
  ].join(" "),
  variants: {
    orientation: {
      vertical: "w-2.5 justify-center",
      horizontal: "h-2.5 flex-col justify-center",
    },
  },
  defaultVariants: { orientation: "vertical" },
});

/** Base UI sets the thumb's length inline. */
export const scrollAreaThumbVariants = createVariants({
  base: "rounded-full bg-border",
  variants: {
    orientation: {
      vertical: "w-full",
      horizontal: "h-full",
    },
  },
  defaultVariants: { orientation: "vertical" },
});
