import { focusRing } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const breadcrumbListVariants = createVariants({
  base: "flex flex-wrap items-center gap-1.5 text-sm break-words text-muted-foreground sm:gap-2",
  variants: {},
});

export const breadcrumbItemVariants = createVariants({
  base: "inline-flex items-center gap-1.5",
  variants: {},
});

export const breadcrumbLinkVariants = createVariants({
  base: [
    "rounded-sm transition-colors duration-fast ease-standard hover:text-foreground",
    focusRing,
  ].join(" "),
  variants: {},
});

export const breadcrumbPageVariants = createVariants({
  base: "font-medium text-foreground",
  variants: {},
});

export const breadcrumbSeparatorVariants = createVariants({
  base: "inline-flex items-center [&>svg]:size-3.5",
  variants: {},
});

export const breadcrumbEllipsisVariants = createVariants({
  base: "flex size-6 items-center justify-center",
  variants: {},
});
