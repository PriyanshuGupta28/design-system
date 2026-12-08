"use client";

import type { ComponentProps } from "react";

import {
  Collapsible as DsCollapsible,
  CollapsibleContent as DsCollapsibleContent,
  CollapsibleTrigger as DsCollapsibleTrigger,
} from "@/components";
import { splitAsChild } from "@/blueprints/lib/as-child";

export function Collapsible({
  onOpenChange,
  ...props
}: Omit<ComponentProps<typeof DsCollapsible>, "onOpenChange"> & {
  onOpenChange?: (open: boolean) => void;
}) {
  return <DsCollapsible onOpenChange={onOpenChange ? (open) => onOpenChange(open) : undefined} {...props} />;
}

export function CollapsibleTrigger({
  asChild,
  children,
  ...props
}: ComponentProps<typeof DsCollapsibleTrigger> & { asChild?: boolean }) {
  const { render, children: content, nonNative } = splitAsChild(asChild, children);
  return (
    <DsCollapsibleTrigger render={render} nativeButton={render ? !nonNative : undefined} {...props}>
      {content}
    </DsCollapsibleTrigger>
  );
}

export function CollapsibleContent(props: ComponentProps<typeof DsCollapsibleContent>) {
  return <DsCollapsibleContent {...props} />;
}
