"use client";

import type { ComponentProps } from "react";

import { Slider as DsSlider } from "@/components";

/**
 * Origin's Slider: `value`/`defaultValue` are arrays (one thumb per entry) and
 * `onValueChange(values)` receives an array. Origin's drag-time value tooltip
 * (`showTooltip`, `tooltipContent`) maps onto our `thumbTooltip`.
 */
export function Slider({
  onValueChange,
  showTooltip,
  tooltipContent,
  ...props
}: Omit<ComponentProps<typeof DsSlider>, "onValueChange" | "value" | "defaultValue"> & {
  value?: number[];
  defaultValue?: number[];
  onValueChange?: (value: number[]) => void;
  showTooltip?: boolean;
  tooltipContent?: (value: number) => React.ReactNode;
}) {
  return (
    <DsSlider
      onValueChange={
        onValueChange
          ? (value) => onValueChange(Array.isArray(value) ? [...value] : [value as number])
          : undefined
      }
      thumbTooltip={showTooltip ? (value) => (tooltipContent ? tooltipContent(value) : value) : undefined}
      {...(props as object)}
    />
  );
}
