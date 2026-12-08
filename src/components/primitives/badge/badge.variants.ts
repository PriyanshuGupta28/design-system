import { createVariants } from "@/lib/utils";

/** Small status label. Flat on purpose: it sits inside text and rows, so no light from above. */
export const badgeVariants = createVariants({
  base: [
    "inline-flex w-fit shrink-0 items-center justify-center gap-1 whitespace-nowrap",
    "rounded-full border px-2 py-0.5 text-xs font-medium leading-4",
    "[&>svg]:size-3 [&>svg]:shrink-0",
  ].join(" "),
  variants: {
    variant: {
      default: "border-transparent bg-ink text-ink-foreground",
      secondary: "border-transparent bg-muted text-foreground",
      outline: "border-input bg-transparent text-foreground",
      success: "border-transparent bg-success/15 text-success",
      warning: "border-transparent bg-warning/20 text-foreground",
      danger: "border-transparent bg-danger/15 text-danger",
    },
  },
  defaultVariants: { variant: "default" },
});
