import { Collapsible as BaseCollapsible } from "@base-ui/react/collapsible";

import { composeClassName } from "@/lib/utils";

import type {
  CollapsibleContentProps,
  CollapsibleProps,
  CollapsibleTriggerProps,
} from "./collapsible.types";
import {
  collapsibleContentVariants,
  collapsibleTriggerVariants,
  collapsibleVariants,
} from "./collapsible.variants";

/**
 * A single section that expands and collapses. Built on Base UI Collapsible.
 * Controlled with `open`/`onOpenChange`, or uncontrolled with `defaultOpen`.
 *
 * @example
 * <Collapsible>
 *   <CollapsibleTrigger>Show details</CollapsibleTrigger>
 *   <CollapsibleContent>Hidden until opened.</CollapsibleContent>
 * </Collapsible>
 */
export function Collapsible({ className, ...props }: CollapsibleProps) {
  return (
    <BaseCollapsible.Root
      data-slot="collapsible"
      className={composeClassName(collapsibleVariants(), className)}
      {...props}
    />
  );
}

/** Toggles the content. Compose with `Button` via `render`. */
export function CollapsibleTrigger({
  className,
  ...props
}: CollapsibleTriggerProps) {
  return (
    <BaseCollapsible.Trigger
      data-slot="collapsible-trigger"
      className={composeClassName(collapsibleTriggerVariants(), className)}
      {...props}
    />
  );
}

/** The collapsible body, with a height animation. */
export function CollapsibleContent({
  className,
  ...props
}: CollapsibleContentProps) {
  return (
    <BaseCollapsible.Panel
      data-slot="collapsible-content"
      className={composeClassName(collapsibleContentVariants(), className)}
      {...props}
    />
  );
}
