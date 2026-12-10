/**
 * Fixed-width text-entry surfaces (e.g. OTP slots) use `controlSurface`.
 * Text-entry controls (Input, NumberField input, Select/Combobox trigger,
 * OTP slots). Sizes match Button: sm h-8, md h-10, lg h-12.
 */
export const controlSurface = [
  "min-w-0 rounded-md border border-input bg-background text-foreground",
  "placeholder:text-muted-foreground",
  "transition-colors duration-fast ease-standard",
  "focus-visible:outline-2 focus-visible:-outline-offset-1 focus-visible:outline-ring",
  "data-invalid:border-danger aria-invalid:border-danger",
  "data-disabled:cursor-not-allowed data-disabled:opacity-50",
].join(" ");

/** `controlSurface` that fills its container: the default for inputs and triggers. */
export const controlBase = `${controlSurface} w-full`;

export const controlSizes = {
  sm: "h-8 px-2.5 text-sm",
  md: "h-10 px-3 text-sm",
  lg: "h-12 px-4 text-base",
} as const;
