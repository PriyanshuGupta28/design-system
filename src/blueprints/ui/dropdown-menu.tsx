"use client";

import type { ComponentProps, ReactNode } from "react";

import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  menuGroupLabelVariants,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSubmenu,
  MenuSubmenuContent,
  MenuSubmenuTrigger,
  MenuTrigger,
} from "@/components";
import { cn } from "@/lib/utils";
import { splitAsChild } from "@/blueprints/lib/as-child";

/** Origin's DropdownMenu (Radix API) on our Menu. `onSelect` maps to `onClick`. */
export function DropdownMenu({
  onOpenChange,
  ...props
}: Omit<ComponentProps<typeof Menu>, "onOpenChange"> & { onOpenChange?: (open: boolean) => void }) {
  return <Menu onOpenChange={onOpenChange ? (open) => onOpenChange(open) : undefined} {...props} />;
}

export function DropdownMenuTrigger({
  asChild,
  children,
  ...props
}: ComponentProps<typeof MenuTrigger> & { asChild?: boolean }) {
  const { render, children: content, nonNative } = splitAsChild(asChild, children);
  return (
    <MenuTrigger render={render} nativeButton={render ? !nonNative : undefined} {...props}>
      {content}
    </MenuTrigger>
  );
}

/** Our `MenuContent` already portals; kept so Origin's JSX needs no changes. */
export function DropdownMenuPortal({ children }: { children?: ReactNode }) {
  return <>{children}</>;
}

export function DropdownMenuContent(props: ComponentProps<typeof MenuContent>) {
  return <MenuContent {...props} />;
}

export function DropdownMenuGroup(props: ComponentProps<typeof MenuGroup>) {
  return <MenuGroup {...props} />;
}

/** Radix allows a label outside any group; Base UI's GroupLabel does not, so render the label as a plain element. */
export function DropdownMenuLabel({
  inset: _inset,
  className,
  ...props
}: ComponentProps<"div"> & { inset?: boolean }) {
  return <div className={cn(menuGroupLabelVariants(), className)} {...props} />;
}

export function DropdownMenuItem({
  asChild,
  children,
  variant,
  inset: _inset,
  onSelect,
  onClick,
  ...props
}: Omit<ComponentProps<typeof MenuItem>, "tone" | "onSelect"> & {
  asChild?: boolean;
  variant?: "default" | "destructive";
  inset?: boolean;
  onSelect?: (event: Event) => void;
}) {
  const { render, children: content, nonNative } = splitAsChild(asChild, children);
  return (
    <MenuItem
      tone={variant === "destructive" ? "danger" : "neutral"}
      render={render}
      nativeButton={render ? !nonNative : undefined}
      onClick={(event) => {
        onClick?.(event);
        onSelect?.(event.nativeEvent);
      }}
      {...props}
    >
      {content}
    </MenuItem>
  );
}

export function DropdownMenuSeparator(props: ComponentProps<typeof MenuSeparator>) {
  return <MenuSeparator {...props} />;
}

/** Right-aligned keyboard hint inside an item. */
export function DropdownMenuShortcut({ className, ...props }: ComponentProps<"span">) {
  return <span className={cn("ms-auto text-xs tracking-widest text-muted-foreground", className)} {...props} />;
}

export function DropdownMenuCheckboxItem({
  onCheckedChange,
  ...props
}: Omit<ComponentProps<typeof MenuCheckboxItem>, "onCheckedChange"> & {
  onCheckedChange?: (checked: boolean) => void;
}) {
  return (
    <MenuCheckboxItem
      onCheckedChange={onCheckedChange ? (checked) => onCheckedChange(checked) : undefined}
      {...props}
    />
  );
}

export function DropdownMenuRadioGroup({
  onValueChange,
  ...props
}: Omit<ComponentProps<typeof MenuRadioGroup>, "onValueChange"> & {
  onValueChange?: (value: string) => void;
}) {
  return (
    <MenuRadioGroup
      onValueChange={onValueChange ? (value) => onValueChange(String(value)) : undefined}
      {...props}
    />
  );
}

export function DropdownMenuRadioItem(props: ComponentProps<typeof MenuRadioItem>) {
  return <MenuRadioItem {...props} />;
}

export function DropdownMenuSub(props: ComponentProps<typeof MenuSubmenu>) {
  return <MenuSubmenu {...props} />;
}

export function DropdownMenuSubTrigger({
  inset: _inset,
  ...props
}: ComponentProps<typeof MenuSubmenuTrigger> & { inset?: boolean }) {
  return <MenuSubmenuTrigger {...props} />;
}

export function DropdownMenuSubContent(props: ComponentProps<typeof MenuSubmenuContent>) {
  return <MenuSubmenuContent {...props} />;
}
