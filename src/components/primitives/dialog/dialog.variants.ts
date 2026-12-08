import { modalSurface, overlayBackdrop } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const dialogBackdropVariants = createVariants({
  base: overlayBackdrop,
  variants: {},
});

/** Full-screen scroll container; `m-auto` on the panel centres it and keeps tall dialogs scrollable. */
export const dialogViewportVariants = createVariants({
  base: "fixed inset-0 flex overflow-y-auto p-4",
  variants: {},
});

export const dialogContentVariants = createVariants({
  base: [
    `relative m-auto flex w-full max-w-lg flex-col gap-4 p-6 ${modalSurface}`,
    "transition duration-normal ease-standard",
    "data-starting-style:scale-95 data-starting-style:opacity-0",
    "data-ending-style:scale-95 data-ending-style:opacity-0",
  ].join(" "),
  variants: {},
});

export const dialogTitleVariants = createVariants({
  base: "text-lg font-semibold",
  variants: {},
});

export const dialogDescriptionVariants = createVariants({
  base: "text-sm text-muted-foreground",
  variants: {},
});
