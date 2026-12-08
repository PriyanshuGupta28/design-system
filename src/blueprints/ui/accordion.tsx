"use client";

import type { ComponentProps } from "react";

import {
  AccordionBareTrigger,
  AccordionHeader,
  Accordion as DsAccordion,
  AccordionContent as DsAccordionContent,
  AccordionItem as DsAccordionItem,
  AccordionTrigger as DsAccordionTrigger,
} from "@/components";

const toArray = (value: string | string[] | undefined) =>
  value === undefined ? undefined : Array.isArray(value) ? value : value === "" ? [] : [value];

/**
 * Origin's Accordion (Radix API): `type="single" | "multiple"`, string values for
 * single. Our Accordion is always collapsible, so `collapsible` has no effect.
 */
export function Accordion({
  type = "single",
  collapsible: _collapsible,
  value,
  defaultValue,
  onValueChange,
  ...props
}: Omit<ComponentProps<typeof DsAccordion>, "value" | "defaultValue" | "onValueChange" | "multiple"> & {
  type?: "single" | "multiple";
  collapsible?: boolean;
  value?: string | string[];
  defaultValue?: string | string[];
  onValueChange?: (value: string & string[]) => void;
}) {
  return (
    <DsAccordion
      multiple={type === "multiple"}
      value={toArray(value)}
      defaultValue={toArray(defaultValue)}
      onValueChange={
        onValueChange
          ? (next) =>
              onValueChange((type === "multiple" ? next : (next[0] ?? "")) as string & string[])
          : undefined
      }
      {...props}
    />
  );
}

export function AccordionItem(props: ComponentProps<typeof DsAccordionItem>) {
  return <DsAccordionItem {...props} />;
}

export function AccordionTrigger(props: ComponentProps<typeof DsAccordionTrigger>) {
  return <DsAccordionTrigger {...props} />;
}

export function AccordionContent(props: ComponentProps<typeof DsAccordionContent>) {
  return <DsAccordionContent {...props} />;
}

/** Stand-in for Radix's `AccordionPrimitive` namespace, for examples that build a custom trigger. */
export const AccordionPrimitive = {
  Header: AccordionHeader,
  Trigger: AccordionBareTrigger,
};
