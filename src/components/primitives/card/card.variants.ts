import { createVariants } from "@/lib/utils";

/**
 * Card = the button's lit construction at surface scale:
 *   frame (edge borders + side rim)  >  face (colour + light from above)  >  content
 * Padding is ONE variable, `--card-padding`, set by `size`. The face pads by it
 * and spaces its children by it, so top, sides, bottom and the gap between
 * parts always match. Override per card with `className="[--card-padding:2rem]"`.
 */
const litFrame = "border-y px-px forced-colors:border";

export const cardVariants = createVariants({
  base: "group/card relative isolate flex flex-col rounded-xl shadow-sm",
  variants: {
    variant: {
      default: `${litFrame} border-surface-edge bg-surface-edge bg-surface-rim text-surface-foreground`,
      ink: `${litFrame} border-ink bg-ink bg-ink-rim text-ink-foreground`,
      outline: "border border-border bg-transparent text-foreground shadow-none",
    },
    size: {
      sm: "[--card-padding:calc(var(--spacing)*4)]",
      md: "[--card-padding:calc(var(--spacing)*5)]",
      lg: "[--card-padding:calc(var(--spacing)*6)]",
    },
  },
  defaultVariants: { variant: "default", size: "md" },
});

export const cardFaceVariants = createVariants({
  base: "flex flex-1 flex-col gap-(--card-padding) rounded-xl-inner p-(--card-padding)",
  variants: {
    variant: {
      default: "bg-surface bg-surface-glow",
      ink: "bg-ink bg-ink-glow",
      outline: "",
    },
  },
  defaultVariants: { variant: "default" },
});

export const cardHeaderVariants = createVariants({
  base: "flex flex-col gap-1.5",
  variants: {},
});

export const cardTitleVariants = createVariants({
  base: "text-lg font-semibold leading-snug tracking-tight text-balance",
  variants: {},
});

export const cardDescriptionVariants = createVariants({
  base: [
    "text-sm text-pretty text-muted-foreground",
    "group-data-[variant=ink]/card:text-ink-foreground/70",
  ].join(" "),
  variants: {},
});

export const cardContentVariants = createVariants({
  base: "flex flex-col gap-3 text-sm",
  variants: {},
});

export const cardFooterVariants = createVariants({
  base: "flex flex-wrap items-center gap-2",
  variants: {},
});
