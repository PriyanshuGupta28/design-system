"use client";

import type { ComponentPropsWithoutRef, ElementType } from "react";

import { useInView } from "@/hooks";

type RevealProps<T extends ElementType> = { as?: T } & Omit<ComponentPropsWithoutRef<T>, "as">;

/**
 * Marks its subtree as revealed once it scrolls into view. Descendants with
 * `bp-draw` / `bp-fade` (see theme.css) then draw themselves on.
 */
export function Reveal<T extends ElementType = "div">({ as, ...props }: RevealProps<T>) {
  const { ref, inView } = useInView<HTMLElement>();
  const Tag = (as ?? "div") as ElementType;
  return <Tag ref={ref} data-revealed={inView} {...props} />;
}
