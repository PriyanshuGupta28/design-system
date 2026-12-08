import { focusRing } from "@/lib/recipes";
import { createVariants } from "@/lib/utils";

/**
 * The button family: one idea, three materials.
 *
 * `primary` (ink), `secondary` and `danger` are surfaces lit from above. Each
 * is built from the same three layers inside one native `<button>`:
 *
 *   1. frame  the button itself. Its top and bottom borders are real borders
 *             in the material's edge colour; the 1px left and right gutters
 *             show a white rim that fades out toward the bottom.
 *   2. face   the coloured surface with a pool of light at the top. Hovering
 *             fades a second layer of light in (opacity only, so it's cheap).
 *   3. label  the text and icons, lifted above the light.
 *
 * `outline`, `ghost` and `link` are quiet: no material, just a hover cue.
 * Colours and light come from tokens (see styles/tokens/effects.css).
 */

/** Frame parts shared by every lit material. */
const litFrame = "border-y px-px forced-colors:border";

/** Face parts shared by every lit material (colours are added per variant). */
const litFace = [
  "overflow-hidden rounded-md-inner",
  "before:absolute before:inset-0 before:opacity-0",
  "before:transition-opacity before:duration-fast before:ease-standard",
  "group-hover/btn:before:opacity-100 group-data-disabled/btn:before:opacity-0",
].join(" ");

/** Layer 1, the button element itself: the frame. */
export const buttonVariants = createVariants({
  base: [
    "group/btn relative isolate inline-flex shrink-0 select-none whitespace-nowrap rounded-md font-medium",
    "transition duration-fast ease-standard",
    focusRing,
    // Base UI sets data-disabled (also when focusableWhenDisabled keeps focus).
    "data-disabled:cursor-not-allowed data-disabled:opacity-50",
    // Press feedback; not while disabled or when the user prefers less motion.
    "active:not-data-disabled:scale-96 motion-reduce:active:scale-100",
  ].join(" "),
  variants: {
    variant: {
      primary: `${litFrame} border-ink bg-ink bg-ink-rim text-ink-foreground`,
      secondary: `${litFrame} border-secondary-edge bg-secondary-edge bg-secondary-rim text-secondary-foreground`,
      danger: `${litFrame} border-danger-edge bg-danger-edge bg-danger-rim text-danger-foreground`,
      outline:
        "border border-input bg-transparent text-foreground hover:not-data-disabled:bg-muted",
      ghost: "bg-transparent text-foreground hover:not-data-disabled:bg-muted",
      link: "bg-transparent text-foreground active:not-data-disabled:scale-100",
    },
    size: {
      sm: "h-8 text-sm",
      md: "h-10 text-sm",
      lg: "h-12 text-base",
      icon: "size-10",
    },
  },
  // A link is as tall as its text.
  compoundVariants: [{ variant: "link", className: "h-auto" }],
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

/** Layer 2, the face inside the frame: padding for every variant, and the lit surface for the three materials. */
export const buttonFaceVariants = createVariants({
  base: "relative flex flex-1 items-center justify-center",
  variants: {
    variant: {
      primary: `${litFace} bg-ink bg-ink-sheen before:bg-ink-sheen-hover`,
      secondary: `${litFace} bg-secondary bg-secondary-sheen before:bg-secondary-sheen-hover`,
      danger: `${litFace} bg-danger-solid bg-danger-sheen before:bg-danger-sheen-hover`,
      outline: "",
      ghost: "",
      link: "",
    },
    size: {
      sm: "px-3",
      md: "px-4",
      lg: "px-6",
      icon: "px-0",
    },
  },
  compoundVariants: [{ variant: "link", className: "px-0" }],
  defaultVariants: {
    variant: "primary",
    size: "md",
  },
});

/**
 * Layer 3, the label span: sits above the light layers.
 * For `link`, a real underline fades in on hover and keyboard focus.
 */
export const buttonContentVariants = createVariants({
  base: "relative z-10 inline-flex items-center justify-center gap-2",
  variants: {
    variant: {
      primary: "",
      secondary: "",
      danger: "",
      outline: "",
      ghost: "",
      link: [
        "underline decoration-transparent decoration-1 underline-offset-4",
        "transition duration-fast ease-standard",
        "group-hover/btn:decoration-current group-focus-visible/btn:decoration-current",
        "group-data-disabled/btn:decoration-transparent",
      ].join(" "),
    },
  },
  defaultVariants: {
    variant: "primary",
  },
});
