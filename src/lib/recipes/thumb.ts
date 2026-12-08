/**
 * The slider grab handle: a wide, low pill in the ink
 * colour with a background-coloured ring and a short grip line in the middle.
 * Size it where it is used (`h-* w-*`); the grip line is a pseudo-element, so
 * the thumb needs to be positioned (Slider thumbs already are). In dark mode
 * ink inverts, so the pill is light. The Switch thumb does not use this: it
 * is a plain one-colour pill.
 */
export const thumbPill = [
  "rounded-full border-2 border-background bg-primary shadow-thumb",
  "after:absolute after:top-1/2 after:left-1/2 after:-translate-1/2 after:rounded-full",
  "after:h-0.5 after:w-2.5 after:bg-primary-foreground",
  "forced-colors:border-[Canvas] forced-colors:bg-[ButtonText] forced-colors:after:bg-[Canvas]",
].join(" ");
