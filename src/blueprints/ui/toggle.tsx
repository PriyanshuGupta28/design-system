"use client";

import type { ComponentProps } from "react";

import { Toggle as DsToggle } from "@/components";

const VARIANT = { default: "ghost", outline: "outline" } as const;
const SIZE = { default: "md", sm: "sm", lg: "lg" } as const;

export function Toggle({
  variant = "default",
  size = "default",
  ...props
}: Omit<ComponentProps<typeof DsToggle>, "variant" | "size"> & {
  variant?: keyof typeof VARIANT;
  size?: keyof typeof SIZE;
}) {
  return <DsToggle variant={VARIANT[variant]} size={SIZE[size]} {...props} />;
}
