"use client";

import type { ComponentProps } from "react";

import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardTrigger,
} from "@/components";
import { splitAsChild } from "@/blueprints/lib/as-child";

/** Origin's HoverCard is our PreviewCard. */
export function HoverCard(props: ComponentProps<typeof PreviewCard>) {
  return <PreviewCard {...props} />;
}

export function HoverCardTrigger({
  asChild,
  children,
  ...props
}: ComponentProps<typeof PreviewCardTrigger> & { asChild?: boolean }) {
  const { render, children: content } = splitAsChild(asChild, children);
  return (
    <PreviewCardTrigger render={render} {...props}>
      {content}
    </PreviewCardTrigger>
  );
}

/** `showArrow` is accepted for compatibility; our panels have no arrow. */
export function HoverCardContent({
  showArrow: _showArrow,
  ...props
}: ComponentProps<typeof PreviewCardContent> & { showArrow?: boolean }) {
  return <PreviewCardContent {...props} />;
}
