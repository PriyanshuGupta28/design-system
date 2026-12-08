"use client";

import type { ComponentProps, ReactNode } from "react";

import {
  Popover as DsPopover,
  PopoverContent as DsPopoverContent,
  PopoverTrigger as DsPopoverTrigger,
} from "@/components";
import { splitAsChild } from "@/blueprints/lib/as-child";

export function Popover({
  onOpenChange,
  ...props
}: Omit<ComponentProps<typeof DsPopover>, "onOpenChange"> & {
  onOpenChange?: (open: boolean) => void;
}) {
  return <DsPopover onOpenChange={onOpenChange ? (open) => onOpenChange(open) : undefined} {...props} />;
}

export function PopoverTrigger({
  asChild,
  children,
  ...props
}: ComponentProps<typeof DsPopoverTrigger> & { asChild?: boolean }) {
  const { render, children: content, nonNative } = splitAsChild(asChild, children);
  return (
    <DsPopoverTrigger render={render} nativeButton={render ? !nonNative : undefined} {...props}>
      {content}
    </DsPopoverTrigger>
  );
}

/** `showArrow` is accepted for compatibility; our panels have no arrow. */
export function PopoverContent({
  showArrow: _showArrow,
  ...props
}: ComponentProps<typeof DsPopoverContent> & { showArrow?: boolean }) {
  return <DsPopoverContent {...props} />;
}

/** Radix lets any element be the popover's anchor; here it simply renders its children. */
export function PopoverAnchor({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}
