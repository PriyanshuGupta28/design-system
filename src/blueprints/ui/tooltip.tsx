"use client";

import type { ComponentProps } from "react";

import {
  Tooltip as DsTooltip,
  TooltipContent as DsTooltipContent,
  TooltipProvider as DsTooltipProvider,
  TooltipTrigger as DsTooltipTrigger,
} from "@/components";
import { splitAsChild } from "@/blueprints/lib/as-child";

/** `delayDuration` is Radix's name for our `delay`. */
export function TooltipProvider({
  delayDuration,
  ...props
}: ComponentProps<typeof DsTooltipProvider> & { delayDuration?: number }) {
  return <DsTooltipProvider delay={delayDuration} {...props} />;
}

export function Tooltip({
  delayDuration: _delayDuration,
  ...props
}: ComponentProps<typeof DsTooltip> & { delayDuration?: number }) {
  return <DsTooltip {...props} />;
}

export function TooltipTrigger({
  asChild,
  children,
  ...props
}: ComponentProps<typeof DsTooltipTrigger> & { asChild?: boolean }) {
  const { render, children: content } = splitAsChild(asChild, children);
  return (
    <DsTooltipTrigger render={render} {...props}>
      {content}
    </DsTooltipTrigger>
  );
}

/** `showArrow` is accepted for compatibility; our panels have no arrow. */
export function TooltipContent({
  showArrow: _showArrow,
  ...props
}: ComponentProps<typeof DsTooltipContent> & { showArrow?: boolean }) {
  return <DsTooltipContent {...props} />;
}
