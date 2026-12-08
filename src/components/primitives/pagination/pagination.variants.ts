import { focusRing } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const paginationVariants = createVariants({
  base: "mx-auto flex w-full justify-center",
  variants: {},
});

export const paginationContentVariants = createVariants({
  base: "flex flex-row items-center gap-1",
  variants: {},
});

/** A page link or the previous/next controls. Quiet at rest, outlined when it is the current page. */
export const paginationLinkVariants = createVariants({
  base: [
    "inline-flex h-9 min-w-9 select-none items-center justify-center gap-1 rounded-md border px-2.5",
    "text-sm font-medium transition-colors duration-fast ease-standard",
    "hover:bg-muted",
    focusRing,
  ].join(" "),
  variants: {
    active: {
      true: "border-input bg-background shadow-sm",
      false: "border-transparent",
    },
  },
  defaultVariants: { active: "false" },
});

export const paginationEllipsisVariants = createVariants({
  base: "flex size-9 items-center justify-center text-muted-foreground",
  variants: {},
});
