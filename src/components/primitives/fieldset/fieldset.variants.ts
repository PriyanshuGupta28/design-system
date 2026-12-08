import { createVariants } from "@/lib/utils";

export const fieldsetVariants = createVariants({
  base: "flex min-w-0 flex-col gap-3",
  variants: {},
});

export const fieldsetLegendVariants = createVariants({
  base: [
    "text-sm font-medium text-foreground",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ].join(" "),
  variants: {},
});
