import { extendTailwindMerge } from "tailwind-merge";

export type ClassValue =
  | string
  | number
  | bigint
  | boolean
  | null
  | undefined
  | ClassDictionary
  | readonly ClassValue[];

export type ClassDictionary = Record<string, unknown>;

/** Flattens strings, arrays and `{ "class": condition }` objects (clsx-style) into class strings. */
function flatten(input: ClassValue, out: string[]) {
  if (!input && input !== 0) return;
  if (typeof input === "string" || typeof input === "number" || typeof input === "bigint") {
    out.push(String(input));
  } else if (Array.isArray(input)) {
    for (const item of input) flatten(item, out);
  } else if (typeof input === "object") {
    for (const [key, on] of Object.entries(input as ClassDictionary)) if (on) out.push(key);
  }
}

/**
 * tailwind-merge taught our custom theme names, so conflicts between them
 * resolve (e.g. `duration-fast` vs `duration-slow`, `h-header` vs `h-10`).
 * Colours need no entry. Shadows with our own names do: an unknown `shadow-*`
 * is taken for a shadow colour, so it would survive a `shadow-lg` override.
 *
 * When you add a token to `theme.css` under `--spacing-*`, `--container-*`,
 * `--ease-*`, `--radius-*`, `--shadow-*` or `--background-image-*`, or a custom `@utility`,
 * add its name here too.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      radius: ["md-inner", "xl-inner", "md-inset"],
      shadow: ["popup", "well", "thumb"],
      spacing: ["header", "below-header", "sidebar", "toc"],
      container: ["content", "page"],
      ease: ["standard", "emphasized"],
    },
    classGroups: {
      // Without this, `bg-ink-sheen` is mistaken for a colour and would
      // wipe out a `bg-ink` background colour in the same class list.
      "bg-image": [
        {
          bg: [
            "ink-sheen",
            "ink-sheen-hover",
            "ink-rim",
            "ink-glow",
            "surface-glow",
            "surface-rim",
            "danger-sheen",
            "danger-sheen-hover",
            "danger-rim",
            "secondary-sheen",
            "secondary-sheen-hover",
            "secondary-rim",
          ],
        },
      ],
      duration: [{ duration: ["fast", "normal", "slow"] }],
    },
  },
});

/**
 * Joins class names, drops falsy values and resolves Tailwind conflicts:
 * the last class wins, so a consumer `className` can override a variant.
 *
 * @example
 * cn("px-4 text-sm", isCompact && "px-2") // → "text-sm px-2"
 */
export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  for (const input of inputs) flatten(input, classes);
  return twMerge(classes);
}
