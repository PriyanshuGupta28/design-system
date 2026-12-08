"use client";

import type { ComponentProps } from "react";

import { Checkbox as DsCheckbox } from "@/components";

/**
 * Origin's Checkbox. Radix expressed "indeterminate" as `checked="indeterminate"`
 * and passed only the boolean to `onCheckedChange`; this keeps that API.
 */
export function Checkbox({
  checked,
  onCheckedChange,
  ...props
}: Omit<ComponentProps<typeof DsCheckbox>, "checked" | "onCheckedChange"> & {
  checked?: boolean | "indeterminate";
  onCheckedChange?: (checked: boolean) => void;
}) {
  const indeterminate = checked === "indeterminate";
  return (
    <DsCheckbox
      checked={checked === undefined ? undefined : checked === true}
      indeterminate={indeterminate || props.indeterminate}
      onCheckedChange={onCheckedChange ? (value) => onCheckedChange(value) : undefined}
      {...props}
    />
  );
}
