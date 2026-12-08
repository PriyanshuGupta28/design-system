import { createVariants } from "@/lib/utils";

export const avatarVariants = createVariants({
  base: [
    "relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full",
    "bg-muted align-middle font-medium text-muted-foreground select-none",
  ].join(" "),
  variants: {
    size: {
      sm: "size-8 text-xs",
      md: "size-10 text-sm",
      lg: "size-12 text-base",
    },
  },
  defaultVariants: { size: "md" },
});

export const avatarImageVariants = createVariants({
  base: "size-full object-cover",
  variants: {},
});

export const avatarFallbackVariants = createVariants({
  base: "flex size-full items-center justify-center",
  variants: {},
});
