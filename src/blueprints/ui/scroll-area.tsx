"use client";

import { Children, isValidElement, type ComponentProps, type ReactElement } from "react";

import { ScrollArea as DsScrollArea } from "@/components";

type Orientation = "vertical" | "horizontal";

/**
 * Origin draws scrollbars by placing `<ScrollBar orientation=… />` inside the
 * area. Our ScrollArea draws them from an `orientation` prop, so the
 * `ScrollBar` children are read to choose it.
 */
export function ScrollBar(_props: { orientation?: Orientation; className?: string }) {
  return null;
}

export function ScrollArea({
  children,
  ...props
}: Omit<ComponentProps<typeof DsScrollArea>, "orientation">) {
  const found = new Set<Orientation>();
  Children.forEach(children as React.ReactNode, (child) => {
    if (isValidElement(child) && child.type === ScrollBar) {
      found.add((child as ReactElement<{ orientation?: Orientation }>).props.orientation ?? "vertical");
    }
  });
  const orientation = found.size > 1 ? "both" : found.has("horizontal") ? "horizontal" : "vertical";
  return (
    <DsScrollArea orientation={orientation} {...props}>
      {children}
    </DsScrollArea>
  );
}
