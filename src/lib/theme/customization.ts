/**
 * Visitor theme customisation: an accent colour, a tint for the neutrals and a
 * corner radius, applied live as CSS custom properties on <html>.
 *
 * Everything is expressed as overrides of the existing `--ds-*` / `--palette-*`
 * tokens, so every component follows with no per-component code. The preset
 * colours below are data for the picker (the one place besides palette.css
 * where raw hex values may live); they never style a component directly.
 */

export const CUSTOMIZATION_STORAGE_KEY = "ds-customization";

export interface Customization {
  /** Accent colour as `#rrggbb`, or `null` for the default ink. */
  accent: string | null;
  /** A key of `TONES`. */
  tone: ToneId;
  /** Base corner radius in px (the `md` radius); the other sizes scale from it. */
  radius: number;
}

export const DEFAULT_RADIUS = 0;
export const MIN_RADIUS = 0;
export const MAX_RADIUS = 20;

export const DEFAULT_CUSTOMIZATION: Customization = {
  accent: null,
  tone: "neutral",
  radius: DEFAULT_RADIUS,
};

export const ACCENTS = [
  { id: "ink", label: "Ink", hex: null },
  { id: "indigo", label: "Indigo", hex: "#4f46e5" },
  { id: "blue", label: "Blue", hex: "#2563eb" },
  { id: "sky", label: "Sky", hex: "#0284c7" },
  { id: "teal", label: "Teal", hex: "#0d9488" },
  { id: "emerald", label: "Emerald", hex: "#059669" },
  { id: "lime", label: "Lime", hex: "#65a30d" },
  { id: "amber", label: "Amber", hex: "#d97706" },
  { id: "orange", label: "Orange", hex: "#ea580c" },
  { id: "rose", label: "Rose", hex: "#e11d48" },
  { id: "fuchsia", label: "Fuchsia", hex: "#c026d3" },
  { id: "violet", label: "Violet", hex: "#7c3aed" },
] as const satisfies readonly { id: string; label: string; hex: string | null }[];

export const TONES = {
  neutral: { label: "Neutral", hue: 0, saturation: 0, swatch: "#a1a1aa" },
  slate: { label: "Slate", hue: 215, saturation: 0.16, swatch: "#8b9bb4" },
  stone: { label: "Stone", hue: 30, saturation: 0.09, swatch: "#b0a79c" },
  warm: { label: "Warm", hue: 35, saturation: 0.16, swatch: "#c2a47e" },
  mauve: { label: "Mauve", hue: 290, saturation: 0.1, swatch: "#b08fb8" },
  sage: { label: "Sage", hue: 150, saturation: 0.1, swatch: "#8fb09d" },
} as const;
export type ToneId = keyof typeof TONES;

/** The default neutral ramp (mirrors tokens/palette.css), re-tinted by `tone`. */
const NEUTRAL_RAMP = {
  50: "#fafafa",
  100: "#f4f4f5",
  200: "#e4e4e7",
  300: "#d4d4d8",
  400: "#a1a1aa",
  500: "#71717a",
  600: "#52525b",
  700: "#3f3f46",
  800: "#27272a",
  900: "#18181b",
  950: "#09090b",
} as const;

/* ------------------------------ colour maths ------------------------------ */

type Rgb = readonly [number, number, number];

function hexToRgb(hex: string): Rgb {
  const value = hex.replace("#", "");
  const full = value.length === 3 ? [...value].map((c) => c + c).join("") : value;
  const int = Number.parseInt(full, 16);
  return [(int >> 16) & 255, (int >> 8) & 255, int & 255];
}

function rgbToHex([r, g, b]: Rgb): string {
  return `#${[r, g, b].map((v) => Math.round(Math.min(255, Math.max(0, v))).toString(16).padStart(2, "0")).join("")}`;
}

function rgbToHsl([r, g, b]: Rgb): [number, number, number] {
  const [rn, gn, bn] = [r / 255, g / 255, b / 255];
  const max = Math.max(rn, gn, bn);
  const min = Math.min(rn, gn, bn);
  const l = (max + min) / 2;
  const d = max - min;
  if (d === 0) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1));
  const h =
    max === rn ? ((gn - bn) / d) % 6 : max === gn ? (bn - rn) / d + 2 : (rn - gn) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}

/** `#rrggbb` from hue (0-360), saturation and lightness (0-1). */
export function hslToHex(h: number, s: number, l: number): string {
  return rgbToHex(hslToRgb(((h % 360) + 360) % 360, s, l));
}

function hslToRgb(h: number, s: number, l: number): Rgb {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] =
    h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}

function luminance([r, g, b]: Rgb): number {
  const [lr, lg, lb] = [r, g, b].map((v) => {
    const c = v / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
  return 0.2126 * lr + 0.7152 * lg + 0.0722 * lb;
}

function contrast(a: Rgb, b: Rgb): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

/** Moves lightness by `amount` (negative darkens). */
function shade(hex: string, amount: number): string {
  const [h, s, l] = rgbToHsl(hexToRgb(hex));
  return rgbToHex(hslToRgb(h, s, Math.min(1, Math.max(0, l + amount))));
}

/** White or near-black, whichever reads better on `hex`. */
function readableOn(hex: string): string {
  const rgb = hexToRgb(hex);
  return contrast(rgb, [255, 255, 255]) >= contrast(rgb, hexToRgb("#09090b")) ? "#ffffff" : "#09090b";
}

export function isHexColor(value: string): boolean {
  return /^#[0-9a-f]{6}$/i.test(value);
}

/* -------------------------------- the tokens ------------------------------- */

const px = (value: number) => `${Math.round(value * 100) / 100 / 16}rem`;

/** The token overrides for a customisation. Empty for the defaults. */
export function buildVars(custom: Customization): Record<string, string> {
  const vars: Record<string, string> = {};

  if (custom.radius !== DEFAULT_RADIUS) {
    vars["--ds-radius-sm"] = px(custom.radius * 0.5);
    vars["--ds-radius-md"] = px(custom.radius);
    vars["--ds-radius-lg"] = px(custom.radius * 1.5);
    vars["--ds-radius-xl"] = px(custom.radius * 2);
  }

  const tone = TONES[custom.tone];
  if (tone.saturation > 0) {
    for (const [step, hex] of Object.entries(NEUTRAL_RAMP)) {
      const [, , lightness] = rgbToHsl(hexToRgb(hex));
      vars[`--palette-neutral-${step}`] = rgbToHex(hslToRgb(tone.hue, tone.saturation, lightness));
    }
  }

  if (custom.accent && isHexColor(custom.accent)) {
    const accent = custom.accent.toLowerCase();
    const onAccent = readableOn(accent);
    vars["--ds-color-ink"] = accent;
    vars["--ds-color-ink-edge"] = shade(accent, -0.16);
    vars["--ds-color-ink-foreground"] = onAccent;
    vars["--ds-color-primary"] = accent;
    vars["--ds-color-primary-hover"] = shade(accent, -0.07);
    vars["--ds-color-primary-foreground"] = onAccent;
    vars["--ds-color-ring"] = accent;
  }

  return vars;
}

/** A `:root` block a visitor can paste into their own stylesheet. */
export function toCss(custom: Customization): string {
  const vars = buildVars(custom);
  const body = Object.entries(vars)
    .map(([name, value]) => `  ${name}: ${value};`)
    .join("\n");
  return body ? `:root {\n${body}\n}` : "/* Default theme: no overrides. */";
}

/* --------------------------------- browser --------------------------------- */

interface Stored {
  state: Customization;
  vars: Record<string, string>;
}

const OWN_VARS = new Set<string>();

function isCustomization(value: unknown): value is Customization {
  if (!value || typeof value !== "object") return false;
  const v = value as Record<string, unknown>;
  return (
    (v.accent === null || (typeof v.accent === "string" && isHexColor(v.accent))) &&
    typeof v.tone === "string" &&
    v.tone in TONES &&
    typeof v.radius === "number" &&
    v.radius >= MIN_RADIUS &&
    v.radius <= MAX_RADIUS
  );
}

/** Browser only. The saved customisation (the defaults if none or invalid). */
export function readCustomization(): Customization {
  try {
    const parsed = JSON.parse(localStorage.getItem(CUSTOMIZATION_STORAGE_KEY) ?? "null") as Stored | null;
    return parsed && isCustomization(parsed.state) ? parsed.state : DEFAULT_CUSTOMIZATION;
  } catch {
    return DEFAULT_CUSTOMIZATION;
  }
}

/** Browser only. Applies the overrides to <html> and saves them. */
export function applyCustomization(custom: Customization): void {
  const vars = buildVars(custom);
  const style = document.documentElement.style;
  for (const name of OWN_VARS) if (!(name in vars)) style.removeProperty(name);
  OWN_VARS.clear();
  for (const [name, value] of Object.entries(vars)) {
    style.setProperty(name, value);
    OWN_VARS.add(name);
  }
  try {
    const isDefault = Object.keys(vars).length === 0;
    if (isDefault) localStorage.removeItem(CUSTOMIZATION_STORAGE_KEY);
    else localStorage.setItem(CUSTOMIZATION_STORAGE_KEY, JSON.stringify({ state: custom, vars } satisfies Stored));
  } catch {
    // Storage blocked: the customisation still applies for this page.
  }
}

/**
 * Inline <head> script: re-applies the saved overrides before first paint (no
 * flash). It only replays the stored `vars`, so it needs none of the maths above.
 */
export const CUSTOMIZATION_SCRIPT = `(function(){try{var d=JSON.parse(localStorage.getItem(${JSON.stringify(
  CUSTOMIZATION_STORAGE_KEY,
)}));if(d&&d.vars){var s=document.documentElement.style;for(var k in d.vars)s.setProperty(k,d.vars[k])}}catch(e){}})()`;

/** A pleasing random combination for "Surprise me". */
export function randomCustomization(): Customization {
  const accents = ACCENTS.filter((a) => a.hex);
  const accent = accents[Math.floor(Math.random() * accents.length)]!.hex;
  const tones = Object.keys(TONES) as ToneId[];
  const tone = tones[Math.floor(Math.random() * tones.length)]!;
  const radius = [0, 4, 8, 12, 16, 20][Math.floor(Math.random() * 6)]!;
  return { accent, tone, radius };
}
