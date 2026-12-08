import { createVariants } from "@/lib/utils";

export const fieldVariants = createVariants({
  base: "flex flex-col gap-2",
  variants: {},
});

export const fieldLabelVariants = createVariants({
  base: [
    "inline-flex w-fit items-center gap-2 text-sm font-medium text-foreground",
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
  ].join(" "),
  variants: {},
});

export const fieldDescriptionVariants = createVariants({
  base: "text-sm text-muted-foreground",
  variants: {},
});

export const fieldErrorVariants = createVariants({
  base: "text-sm text-danger",
  variants: {},
});

export const fieldItemVariants = createVariants({
  base: "flex flex-col gap-1",
  variants: {},
});
