import { readFileSync } from "node:fs";
import path from "node:path";

/*
 * Tailwind's default theme, read from the installed package while building, so
 * the Colours and Typography pages always show what the classes really do. Like
 * the registry, this must only run at build time: the pages stay fully static.
 */

export const STEPS = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"] as const;

export interface Shade {
  step: string;
  oklch: string;
  hex: string;
}
export interface ColourFamily {
  name: string;
  shades: readonly Shade[];
}

function themeValues(): Map<string, string> {
  const file = path.join(/*turbopackIgnore: true*/ process.cwd(), "node_modules/tailwindcss/theme.css");
  const css = readFileSync(/*turbopackIgnore: true*/ file, "utf8");
  return new Map([...css.matchAll(/^\s*--([\w-]+):\s*([^;]+);/gm)].map((match) => [match[1], match[2].replace(/\s+/g, " ").trim()]));
}

/** A grey has no hue (`none`). `oklch(62.3% 0.214 259.815)` -> `#2b7fff`: OKLCH to OKLab to linear sRGB to sRGB, clipped to what a screen can show. */
function oklchToHex(value: string): string {
  const [l, c, h = 0] = (value.match(/[\d.]+/g) ?? []).map(Number);
  const lightness = l / 100;
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const L = (lightness + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (lightness - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (lightness - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return `#${[
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ]
    .map((linear) => {
      const channel = linear <= 0.0031308 ? 12.92 * linear : 1.055 * linear ** (1 / 2.4) - 0.055;
      return Math.round(Math.min(1, Math.max(0, channel)) * 255).toString(16).padStart(2, "0");
    })
    .join("")}`;
}

/** Every hue in Tailwind's own order. */
export function colourFamilies(): ColourFamily[] {
  const values = themeValues();
  const names = [...values.keys()].flatMap((key) => key.match(/^color-([a-z]+)-500$/)?.[1] ?? []);
  return names.map((name) => ({
    name,
    shades: STEPS.map((step) => {
      const oklch = values.get(`color-${name}-${step}`) ?? "";
      return { step, oklch, hex: oklchToHex(oklch) };
    }),
  }));
}

/** `1.25rem` -> `20px`. */
const px = (rem: string) => `${Number.parseFloat(rem) * 16}px`;

/** What a type utility sets, in words: `text-xl` -> `20px / 28px`. */
export function typeValue(utility: string): string {
  const values = themeValues();
  const [kind, name] = [utility.slice(0, utility.indexOf("-")), utility.slice(utility.indexOf("-") + 1)];
  if (kind === "text") {
    const size = values.get(`text-${name}`) ?? "";
    const ratio = (values.get(`text-${name}--line-height`) ?? "1").match(/[\d.]+/g)?.map(Number) ?? [1];
    const line = Math.round(Number.parseFloat(size) * 16 * (ratio.length === 2 ? ratio[0] / ratio[1] : ratio[0]));
    return `${px(size)} / ${line}px`;
  }
  return values.get(kind === "font" ? `font-weight-${name}` : utility) ?? "";
}
