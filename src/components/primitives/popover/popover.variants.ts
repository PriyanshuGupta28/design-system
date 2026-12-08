import { popupAnimation, popupSurface } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const popoverContentVariants = createVariants({
  base: `${popupSurface} ${popupAnimation} flex w-72 max-w-(--available-width) flex-col gap-2 p-4`,
  variants: {},
});

export const popoverTitleVariants = createVariants({
  base: "text-sm font-semibold",
  variants: {},
});

export const popoverDescriptionVariants = createVariants({
  base: "text-sm text-muted-foreground",
  variants: {},
});
