"use client";

import type { ComponentProps } from "react";

import {
  NavigationMenu as DsNavigationMenu,
  NavigationMenuContent as DsNavigationMenuContent,
  NavigationMenuItem as DsNavigationMenuItem,
  NavigationMenuLink as DsNavigationMenuLink,
  NavigationMenuList as DsNavigationMenuList,
  NavigationMenuTrigger as DsNavigationMenuTrigger,
} from "@/components";

export function NavigationMenu({
  viewport: _viewport,
  ...props
}: ComponentProps<typeof DsNavigationMenu> & { viewport?: boolean }) {
  return <DsNavigationMenu {...props} />;
}

export function NavigationMenuList(props: ComponentProps<typeof DsNavigationMenuList>) {
  return <DsNavigationMenuList {...props} />;
}

export function NavigationMenuItem(props: ComponentProps<typeof DsNavigationMenuItem>) {
  return <DsNavigationMenuItem {...props} />;
}

export function NavigationMenuTrigger(props: ComponentProps<typeof DsNavigationMenuTrigger>) {
  return <DsNavigationMenuTrigger {...props} />;
}

export function NavigationMenuContent(props: ComponentProps<typeof DsNavigationMenuContent>) {
  return <DsNavigationMenuContent {...props} />;
}

export function NavigationMenuLink(props: ComponentProps<typeof DsNavigationMenuLink>) {
  return <DsNavigationMenuLink {...props} />;
}
