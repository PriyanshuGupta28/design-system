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

/**
 * Lit buttons (default, destructive, secondary) keep a 1px side gutter that
 * shows the rim of light, so a blueprint's `px-2` on the frame would widen it
 * and smear the rim. Padding classes are dropped for those variants; the face
 * already pads by `size`.
 */
const LIT = new Set<BlueprintVariant>(["default", "destructive", "secondary"]);
const PADDING = /^(p|px|py|ps|pe|pl|pr)-/;

function withoutPadding(className?: string) {
  return className?.split(/\s+/).filter((name) => !PADDING.test(name)).join(" ");
}

export function Button({
  variant = "default",
  size = "default",
  asChild,
  children,
  className,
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
      className={LIT.has(variant) && size !== "icon" ? withoutPadding(className) : className}
      {...(props as object)}
    >
      {content}
    </DsButton>
  );
}
