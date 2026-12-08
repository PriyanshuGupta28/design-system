"use client";

import {
  checkboxesFeature,
  hotkeysCoreFeature,
  selectionFeature,
  syncDataLoaderFeature,
} from "@headless-tree/core";
import { useTree } from "@headless-tree/react";
import { Checkbox } from "@/blueprints/ui/checkbox";
import { Tree, TreeItem, TreeItemLabel } from "@/blueprints/ui/tree";

interface Item {
  name: string;
  children?: string[];
}

const items: Record<string, Item> = {
  apis: { name: "Endpoints" },
  backend: { children: ["apis", "infrastructure"], name: "Services" },
  company: {
    children: ["engineering", "marketing", "operations"],
    name: "Studio",
  },
  components: { name: "Widgets" },
  content: { name: "Articles" },
  "design-system": {
    children: ["components", "tokens", "guidelines"],
    name: "Style Kit",
  },
  engineering: {
    children: ["frontend", "backend", "platform-team"],
    name: "Build",
  },
  finance: { name: "Budgets" },
  frontend: { children: ["design-system", "web-platform"], name: "Interface" },
  guidelines: { name: "Handbook" },
  hr: { name: "People" },
  infrastructure: { name: "Hosting" },
  marketing: { children: ["content", "seo"], name: "Outreach" },
  operations: { children: ["hr", "finance"], name: "Admin" },
  "platform-team": { name: "Core Crew" },
  seo: { name: "Search" },
  tokens: { name: "Variables" },
  "web-platform": { name: "Web Shell" },
};

const indent = 20;

export default function Checkbox24() {
  const tree = useTree<Item>({
    dataLoader: {
      getChildren: (itemId) => items[itemId].children ?? [],
      getItem: (itemId) => items[itemId],
    },
    features: [
      syncDataLoaderFeature,
      selectionFeature,
      checkboxesFeature,
      hotkeysCoreFeature,
    ],
    getItemName: (item) => item.getItemData().name,
    indent,
    initialState: {
      checkedItems: ["components", "tokens"],
      expandedItems: ["engineering", "frontend", "design-system"],
    },
    isItemFolder: (item) => (item.getItemData()?.children?.length ?? 0) > 0,
    rootItemId: "company",
  });

  return (
    <div className="flex h-full flex-col gap-1.5 *:first:grow">
      <Tree indent={indent} tree={tree}>
        {tree.getItems().map((item) => {
          return (
            <div
              className="flex items-center gap-2 not-last:pb-0.5"
              key={item.getId()}
            >
              <TreeItem className="flex-1 not-last:pb-0" item={item}>
                <TreeItemLabel />
              </TreeItem>
              <Checkbox
                checked={
                  {
                    checked: true,
                    indeterminate: "indeterminate" as const,
                    unchecked: false,
                  }[item.getCheckedState()]
                }
                onCheckedChange={(checked) => {
                  const checkboxProps = item.getCheckboxProps();
                  checkboxProps.onChange?.({ target: { checked } });
                }}
              />
            </div>
          );
        })}
      </Tree>

      <div className="space-y-2">
        <p
          aria-live="polite"
          className="mt-2 text-muted-foreground text-xs"
          role="region"
        >
          Hierarchy with ticks on the right ∙{" "}
          <a
            className="underline hover:text-foreground"
            href="https://headless-tree.lukasbach.com"
            rel="noopener noreferrer"
            target="_blank"
          >
            Docs
          </a>
        </p>
      </div>
    </div>
  );
}
