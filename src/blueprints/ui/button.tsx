"use client";

import type { ComponentProps } from "react";

import { Button as DsButton, buttonVariants as dsButtonVariants } from "@/components";
import { cn } from "@/lib/utils";
import { splitAsChild } from "@/blueprints/lib/as-child";

/** Origin's variant and size names, mapped onto ours. */
const VARIANT = {
  default: "primary",
  destructive: "danger",
  secondary: "secondary",
  outline: "outline",
  ghost: "ghost",
  link: "link",
} as const;
const SIZE = { default: "md", sm: "sm", lg: "lg", icon: "icon" } as const;

type BlueprintVariant = keyof typeof VARIANT;
type BlueprintSize = keyof typeof SIZE;

export function buttonVariants({
  variant = "default",
  size = "default",
  className,
}: {
  variant?: BlueprintVariant;
  size?: BlueprintSize;
  className?: string;
} = {}) {
  return cn(dsButtonVariants({ variant: VARIANT[variant], size: SIZE[size] }), className);
}

export function Button({
  variant = "default",
  size = "default",
  asChild,
  children,
  ...props
}: Omit<ComponentProps<"button">, "color"> & {
  variant?: BlueprintVariant;
  size?: BlueprintSize;
  asChild?: boolean;
}) {
  const { render, children: content, nonNative } = splitAsChild(asChild, children);
  return (
    <DsButton
      variant={VARIANT[variant]}
      size={SIZE[size]}
      render={render}
      nativeButton={render ? !nonNative : undefined}
      {...(props as object)}
    >
      {content}
    </DsButton>
  );
}
