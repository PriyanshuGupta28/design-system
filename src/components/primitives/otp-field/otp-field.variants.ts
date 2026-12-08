import { controlSurface } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const otpFieldVariants = createVariants({
  base: "flex items-center gap-2",
  variants: {},
});

/**
 * Square slots: `controlSurface` (no `w-full`) sized by `size-*`.
 * An empty slot is a well pressed into the page (shade inside the top, light
 * on the bottom lip: the same light as the buttons). A filled slot comes
 * forward onto the surface colour.
 */
export const otpFieldInputVariants = createVariants({
  base: [
    controlSurface,
    "shrink-0 p-0 text-center tabular-nums shadow-well",
    "data-filled:bg-surface data-filled:font-medium",
    "focus:bg-background focus:shadow-none",
  ].join(" "),
  variants: {
    size: {
      sm: "size-8 text-sm",
      md: "size-10 text-sm",
      lg: "size-12 text-base",
    },
  },
  defaultVariants: { size: "md" },
});

export const otpFieldSeparatorVariants = createVariants({
  base: "h-0.5 w-3 shrink-0 rounded-full bg-muted-foreground",
  variants: {},
});
