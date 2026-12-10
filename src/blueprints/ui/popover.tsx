"use client";

import { cloneElement, createContext, isValidElement, useContext, useState } from "react";
import type { ComponentProps, ReactElement, ReactNode, Ref } from "react";

import {
  Popover as DsPopover,
  PopoverContent as DsPopoverContent,
  PopoverTrigger as DsPopoverTrigger,
} from "@/components";
import { splitAsChild } from "@/blueprints/lib/as-child";

const PopoverAnchorContext = createContext<{
  anchor: HTMLElement | null;
  setAnchor: (el: HTMLElement | null) => void;
} | null>(null);

export function Popover({
  onOpenChange,
  ...props
}: Omit<ComponentProps<typeof DsPopover>, "onOpenChange"> & {
  onOpenChange?: (open: boolean) => void;
}) {
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  return (
    <PopoverAnchorContext.Provider value={{ anchor, setAnchor }}>
      <DsPopover onOpenChange={onOpenChange ? (open) => onOpenChange(open) : undefined} {...props} />
    </PopoverAnchorContext.Provider>
  );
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
  const ctx = useContext(PopoverAnchorContext);
  return <DsPopoverContent anchor={ctx?.anchor ?? undefined} {...props} />;
}

/** Radix lets any element be the popover's anchor; the panel positions against it instead of the trigger. */
export function PopoverAnchor({ children }: { children?: ReactNode }) {
  const ctx = useContext(PopoverAnchorContext);
  if (!ctx || !isValidElement(children)) return <>{children}</>;
  return cloneElement(children as ReactElement<{ ref?: Ref<HTMLElement> }>, { ref: ctx.setAnchor });
}
