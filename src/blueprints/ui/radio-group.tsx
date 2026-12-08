"use client";

import type { ComponentProps } from "react";

import { RadioGroup as DsRadioGroup, RadioGroupItem as DsRadioGroupItem } from "@/components";

/** Origin's RadioGroup: `value`/`defaultValue` are strings, `onValueChange(value)`. */
export function RadioGroup({
  onValueChange,
  ...props
}: Omit<ComponentProps<typeof DsRadioGroup>, "onValueChange" | "value" | "defaultValue"> & {
  value?: string;
  defaultValue?: string;
  /** Typed loosely: examples narrow `value` to a union of their option strings. */
  onValueChange?: (value: never) => void;
}) {
  return (
    <DsRadioGroup
      onValueChange={onValueChange ? (value) => onValueChange(String(value) as never) : undefined}
      {...(props as object)}
    />
  );
}

export function RadioGroupItem(props: ComponentProps<typeof DsRadioGroupItem>) {
  return <DsRadioGroupItem {...props} />;
}
