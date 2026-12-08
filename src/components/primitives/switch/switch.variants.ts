import { disabledState, focusRing } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

export const switchVariants = createVariants({
  base: [
    "inline-flex h-6 w-11 shrink-0 items-center rounded-full",
    // Off: black track, white thumb. On: white track, black thumb (ink tokens
    // are the same in both themes). The transparent border is the thumb's
    // margin (the track colour shows through it). A 1px outer ring, not a
    // border, keeps the track visible on a white surface (on) and a dark one (off).
    "border-2 border-transparent bg-ink ring-1 ring-transparent dark:ring-input",
    "transition-colors duration-fast ease-standard",
    "data-checked:bg-ink-foreground data-checked:ring-input",
    "data-invalid:border-danger",
    focusRing,
    disabledState,
  ].join(" "),
  variants: {},
});

export const switchThumbVariants = createVariants({
  base: [
    // One solid colour, no ring, outline or grip line. White when off, black when on.
    "pointer-events-none block h-4 w-6 rounded-full bg-ink-foreground",
    "transition duration-fast ease-standard",
    "data-checked:translate-x-4 data-checked:bg-ink",
  ].join(" "),
  variants: {},
});
