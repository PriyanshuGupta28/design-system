import { Accordion as BaseAccordion } from "@base-ui/react/accordion";

import { ChevronDownIcon } from "@/icons";
import { composeClassName } from "@/lib/utils";

import type {
  AccordionBareTriggerProps,
  AccordionContentProps,
  AccordionHeaderProps,
  AccordionItemProps,
  AccordionProps,
  AccordionTriggerProps,
} from "./accordion.types";
import {
  accordionBareTriggerVariants,
  accordionContentVariants,
  accordionItemVariants,
  accordionTriggerIconVariants,
  accordionTriggerVariants,
  accordionVariants,
} from "./accordion.variants";

/**
 * A stack of headed, collapsible sections. Built on Base UI Accordion.
 * One item open at a time by default; pass `multiple` to allow several.
 *
 * @example
 * <Accordion defaultValue={["intro"]}>
 *   <AccordionItem value="intro">
 *     <AccordionTrigger>What is it?</AccordionTrigger>
 *     <AccordionContent>A token-driven component library.</AccordionContent>
 *   </AccordionItem>
 * </Accordion>
 */
export function Accordion({ className, ...props }: AccordionProps) {
  return (
    <BaseAccordion.Root
      data-slot="accordion"
      className={composeClassName(accordionVariants(), className)}
      {...props}
    />
  );
}

/** One section of an `Accordion`: a trigger plus its content. */
export function AccordionItem({ className, ...props }: AccordionItemProps) {
  return (
    <BaseAccordion.Item
      data-slot="accordion-item"
      className={composeClassName(accordionItemVariants(), className)}
      {...props}
    />
  );
}

/** Heading button that toggles its item; renders a rotating chevron. */
export function AccordionTrigger({
  className,
  children,
  ...props
}: AccordionTriggerProps) {
  return (
    <BaseAccordion.Header data-slot="accordion-header" className="flex">
      <BaseAccordion.Trigger
        data-slot="accordion-trigger"
        className={composeClassName(accordionTriggerVariants(), className)}
        {...props}
      >
        {children}
        <ChevronDownIcon className={accordionTriggerIconVariants()} />
      </BaseAccordion.Trigger>
    </BaseAccordion.Header>
  );
}

/** Collapsible body of an item, with a height animation. */
export function AccordionContent({
  className,
  children,
  ...props
}: AccordionContentProps) {
  return (
    <BaseAccordion.Panel
      data-slot="accordion-content"
      className={composeClassName(accordionContentVariants(), className)}
      {...props}
    >
      <div className="pb-4">{children}</div>
    </BaseAccordion.Panel>
  );
}

/** The heading element that wraps a trigger. Use with `AccordionBareTrigger` to build a custom trigger. */
export function AccordionHeader({ className, ...props }: AccordionHeaderProps) {
  return (
    <BaseAccordion.Header
      data-slot="accordion-header"
      className={composeClassName("flex", className)}
      {...props}
    />
  );
}

/**
 * An unstyled trigger (no chevron, no padding) for fully custom headers, e.g. a
 * plus/minus icon. Style it with `className`; it exposes `data-panel-open`.
 */
export function AccordionBareTrigger({ className, ...props }: AccordionBareTriggerProps) {
  return (
    <BaseAccordion.Trigger
      data-slot="accordion-trigger"
      className={composeClassName(accordionBareTriggerVariants(), className)}
      {...props}
    />
  );
}
