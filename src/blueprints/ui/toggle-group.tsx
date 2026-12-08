"use client";

import type { ComponentProps } from "react";

import { ToggleGroup as DsToggleGroup, ToggleGroupItem as DsToggleGroupItem } from "@/components";

const toArray = (value: string | string[] | undefined) =>
  value === undefined ? undefined : Array.isArray(value) ? value : value === "" ? [] : [value];

/** Origin's ToggleGroup (Radix API): `type`, and a string `value` for single mode. */
export function ToggleGroup({
  type = "single",
  value,
  defaultValue,
  onValueChange,
  variant: _variant,
  size: _size,
  ...props
}: Omit<ComponentProps<typeof DsToggleGroup>, "value" | "defaultValue" | "onValueChange" | "multiple"> & {
  type?: "single" | "multiple";
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string & string[]) => void;
  variant?: string;
  size?: string;
}) {
  return (
    <DsToggleGroup
      multiple={type === "multiple"}
      value={toArray(value)}
      defaultValue={toArray(defaultValue)}
      onValueChange={
        onValueChange
          ? (next) => onValueChange((type === "multiple" ? next : (next[0] ?? "")) as string & string[])
          : undefined
      }
      {...props}
    />
  );
}

export function ToggleGroupItem(props: ComponentProps<typeof DsToggleGroupItem>) {
  return <DsToggleGroupItem {...props} />;
}
