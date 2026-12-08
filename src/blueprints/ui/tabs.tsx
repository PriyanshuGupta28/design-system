"use client";

import type { ComponentProps } from "react";

import { Tabs as DsTabs, TabsList as DsTabsList, TabsPanel, TabsTab } from "@/components";

/** Origin's Tabs: `TabsTrigger` is our `TabsTab`, `TabsContent` is our `TabsPanel`. */
export function Tabs({
  onValueChange,
  ...props
}: Omit<ComponentProps<typeof DsTabs>, "onValueChange"> & {
  onValueChange?: (value: string) => void;
}) {
  return (
    <DsTabs
      onValueChange={onValueChange ? (value) => onValueChange(String(value)) : undefined}
      {...props}
    />
  );
}

export function TabsList(props: ComponentProps<typeof DsTabsList>) {
  return <DsTabsList {...props} />;
}

export function TabsTrigger(props: ComponentProps<typeof TabsTab>) {
  return <TabsTab {...props} />;
}

export function TabsContent(props: ComponentProps<typeof TabsPanel>) {
  return <TabsPanel {...props} />;
}
