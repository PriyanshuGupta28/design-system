import type { ToggleGroupProps } from "@/components/primitives";

export type ThemeSwitcherProps = Omit<
  ToggleGroupProps,
  "value" | "defaultValue" | "onValueChange" | "multiple"
>;
