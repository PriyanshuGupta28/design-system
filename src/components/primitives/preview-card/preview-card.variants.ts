import { popupAnimation, popupSurface } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const previewCardContentVariants = createVariants({
  base: `${popupSurface} ${popupAnimation} flex w-80 max-w-(--available-width) flex-col gap-2 p-4`,
  variants: {},
});
