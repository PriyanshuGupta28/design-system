import { focusRing } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const customizerPanelVariants = createVariants({
  base: "w-80 gap-5 p-5",
  variants: {},
});

export const customizerLabelVariants = createVariants({
  base: "flex items-center justify-between text-xs font-medium tracking-wide text-muted-foreground uppercase",
  variants: {},
});

/** A round colour swatch; its colour is set inline (it is user data). */
export const customizerSwatchVariants = createVariants({
  base: [
    "relative inline-flex size-7 shrink-0 items-center justify-center rounded-full",
    "shadow-thumb transition duration-fast ease-standard hover:scale-110 active:scale-95",
    "motion-reduce:transition-none motion-reduce:hover:scale-100",
    "data-[selected=true]:outline-2 data-[selected=true]:outline-offset-2 data-[selected=true]:outline-foreground",
    focusRing,
  ].join(" "),
  variants: {},
});

export const customizerToneVariants = createVariants({
  base: [
    "flex items-center gap-2 rounded-md border border-input px-2 py-1.5 text-xs font-medium",
    "transition-colors duration-fast ease-standard hover:bg-muted",
    "data-[selected=true]:border-foreground data-[selected=true]:bg-muted",
    focusRing,
  ].join(" "),
  variants: {},
});

/** The live preview: a corner drawn with the current radius token. */
export const customizerCornerVariants = createVariants({
  base: "size-10 shrink-0 rounded-tl-xl border-t-2 border-l-2 border-foreground transition-[border-radius] duration-fast ease-standard",
  variants: {},
});
