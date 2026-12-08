"use client";

import {
  Children,
  isValidElement,
  type ComponentProps,
  type ReactElement,
  type ReactNode,
} from "react";

import {
  Select as DsSelect,
  SelectContent as DsSelectContent,
  SelectGroup as DsSelectGroup,
  SelectGroupLabel,
  SelectItem as DsSelectItem,
  SelectSeparator as DsSelectSeparator,
  SelectTrigger as DsSelectTrigger,
  SelectValue as DsSelectValue,
} from "@/components";

/**
 * Origin's Select (Radix API): `<Select><SelectTrigger><SelectValue/></SelectTrigger>
 * <SelectContent><SelectItem value="a">A</SelectItem>…`. Base UI needs an `items`
 * list to print the chosen label in the trigger, so it is collected from the
 * `SelectItem` elements found anywhere inside `children`.
 */
export function SelectItem(props: ComponentProps<typeof DsSelectItem>) {
  return <DsSelectItem {...props} />;
}

type ItemElement = ReactElement<{ value: string; children?: ReactNode }>;

function collectItems(node: ReactNode, out: { value: string; label: ReactNode }[] = []) {
  Children.forEach(node, (child) => {
    if (!isValidElement(child)) return;
    const element = child as ItemElement;
    if (element.type === SelectItem) {
      out.push({ value: element.props.value, label: element.props.children });
    } else if ((element.props as { children?: ReactNode }).children) {
      collectItems((element.props as { children?: ReactNode }).children, out);
    }
  });
  return out;
}

export function Select({
  children,
  onValueChange,
  ...props
}: Omit<ComponentProps<typeof DsSelect<string>>, "onValueChange" | "items"> & {
  onValueChange?: (value: string) => void;
}) {
  return (
    <DsSelect<string>
      items={collectItems(children)}
      onValueChange={onValueChange ? (value) => onValueChange(String(value ?? "")) : undefined}
      {...props}
    >
      {children}
    </DsSelect>
  );
}

export function SelectTrigger(props: ComponentProps<typeof DsSelectTrigger>) {
  return <DsSelectTrigger {...props} />;
}

export function SelectValue(props: ComponentProps<typeof DsSelectValue>) {
  return <DsSelectValue {...props} />;
}

export function SelectContent({
  position: _position,
  ...props
}: ComponentProps<typeof DsSelectContent> & { position?: string }) {
  return <DsSelectContent {...props} />;
}

export function SelectGroup(props: ComponentProps<typeof DsSelectGroup>) {
  return <DsSelectGroup {...props} />;
}

export function SelectLabel(props: ComponentProps<typeof SelectGroupLabel>) {
  return <SelectGroupLabel {...props} />;
}

export function SelectSeparator(props: ComponentProps<typeof DsSelectSeparator>) {
  return <DsSelectSeparator {...props} />;
}
