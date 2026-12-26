import { createVariants } from "@/lib/utils";

export const toggleGroupVariants = createVariants({
  base: "inline-flex items-center gap-0.5 rounded-md border bg-background p-0.5",
  variants: {},
});

export const toggleGroupItemVariants = createVariants({
  base: [
    "inline-flex select-none items-center justify-center gap-2 rounded-md-inset",
    "text-muted-foreground transition-colors duration-fast ease-standard",
    "hover:not-data-disabled:text-foreground",
    "data-pressed:bg-muted data-pressed:text-foreground",
    "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-ring",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ].join(" "),
  variants: {
    size: {
      sm: "h-7 min-w-7 px-1.5 text-xs",
      md: "h-8 min-w-8 px-2 text-sm",
    },
  },
  defaultVariants: { size: "md" },
});
