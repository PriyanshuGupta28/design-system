import { Tabs as BaseTabs } from "@base-ui/react/tabs";

import { composeClassName } from "@/lib/utils";

import type {
  TabsIndicatorProps,
  TabsListProps,
  TabsPanelProps,
  TabsProps,
  TabsTabProps,
} from "./tabs.types";
import {
  tabsIndicatorVariants,
  tabsListVariants,
  tabsPanelVariants,
  tabsTabVariants,
  tabsVariants,
} from "./tabs.variants";

/**
 * Switches between panels of related content. Built on Base UI Tabs.
 * Each `TabsTab` and `TabsPanel` share a `value`. Add `TabsIndicator` inside
 * `TabsList` for the animated underline. Supports `orientation="vertical"`.
 *
 * @example
 * <Tabs defaultValue="overview">
 *   <TabsList aria-label="Project">
 *     <TabsTab value="overview">Overview</TabsTab>
 *     <TabsTab value="settings">Settings</TabsTab>
 *     <TabsIndicator />
 *   </TabsList>
 *   <TabsPanel value="overview">…</TabsPanel>
 *   <TabsPanel value="settings">…</TabsPanel>
 * </Tabs>
 */
export function Tabs({ className, ...props }: TabsProps) {
  return (
    <BaseTabs.Root
      data-slot="tabs"
      className={composeClassName(tabsVariants(), className)}
      {...props}
    />
  );
}

/** Row (or column) of tabs; arrow keys move between them. */
export function TabsList({ className, ...props }: TabsListProps) {
  return (
    <BaseTabs.List
      data-slot="tabs-list"
      className={composeClassName(tabsListVariants(), className)}
      {...props}
    />
  );
}

/** One tab button. Its `value` selects the matching `TabsPanel`. */
export function TabsTab({ className, ...props }: TabsTabProps) {
  return (
    <BaseTabs.Tab
      data-slot="tabs-tab"
      className={composeClassName(tabsTabVariants(), className)}
      {...props}
    />
  );
}

/** Animated underline under the active tab. Place inside `TabsList`. */
export function TabsIndicator({ className, ...props }: TabsIndicatorProps) {
  return (
    <BaseTabs.Indicator
      data-slot="tabs-indicator"
      className={composeClassName(tabsIndicatorVariants(), className)}
      {...props}
    />
  );
}

/** Content shown while its `value` is the active tab. */
export function TabsPanel({ className, ...props }: TabsPanelProps) {
  return (
    <BaseTabs.Panel
      data-slot="tabs-panel"
      className={composeClassName(tabsPanelVariants(), className)}
      {...props}
    />
  );
}
