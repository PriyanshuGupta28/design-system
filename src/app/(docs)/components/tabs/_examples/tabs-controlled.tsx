"use client";

import { useState } from "react";

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@/components";

export function TabsControlledExample() {
  const [value, setValue] = useState<string>("week");

  return (
    <Tabs
      value={value}
      onValueChange={(next) => setValue(String(next))}
      className="mx-auto max-w-md"
    >
      <TabsList aria-label="Range">
        <TabsTab value="day">Day</TabsTab>
        <TabsTab value="week">Week</TabsTab>
        <TabsTab value="month">Month</TabsTab>
        <TabsIndicator />
      </TabsList>
      <TabsPanel value="day">Showing the last 24 hours.</TabsPanel>
      <TabsPanel value="week">Showing the last 7 days.</TabsPanel>
      <TabsPanel value="month">Showing the last 30 days.</TabsPanel>
      <p className="text-sm text-muted-foreground">Selected: {value}</p>
    </Tabs>
  );
}
