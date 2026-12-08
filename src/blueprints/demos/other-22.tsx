"use client";

import {
  type FeatureImplementation,
  hotkeysCoreFeature,
  selectionFeature,
  syncDataLoaderFeature,
} from "@headless-tree/core";
import { useTree } from "@headless-tree/react";
import { FolderIcon, FolderOpenIcon } from "lucide-react";
import type React from "react";
import { Tree, TreeItem, TreeItemLabel } from "@/blueprints/ui/tree";

interface Item {
  name: string;
  children?: string[];
}

const items: Record<string, Item> = {
  apis: { name: "Gateways" },
  backend: { children: ["apis", "infrastructure"], name: "Services" },
  company: {
    children: ["engineering", "marketing", "operations"],
    name: "Northwind",
  },
  components: { name: "Widgets" },
  content: { name: "Editorial" },
  "design-system": {
    children: ["components", "tokens", "guidelines"],
    name: "Pattern Library",
  },
  engineering: {
    children: ["frontend", "backend", "platform-team"],
    name: "Product Studio",
  },
  finance: { name: "Billing" },
  frontend: { children: ["design-system", "web-platform"], name: "Interface" },
  guidelines: { name: "Handbook" },
  hr: { name: "People" },
  infrastructure: { name: "Hosting" },
  marketing: { children: ["content", "seo"], name: "Outreach" },
  operations: { children: ["hr", "finance"], name: "Back Office" },
  "platform-team": { name: "Core Team" },
  seo: { name: "Discovery" },
  tokens: { name: "Variables" },
  "web-platform": { name: "Site Shell" },
};

const indent = 20;

const doubleClickExpandFeature: FeatureImplementation = {
  itemInstance: {
    getProps: ({ tree, item, prev }) => ({
      ...prev?.(),
      onClick: (e: React.MouseEvent) => {
        if (e.shiftKey) {
          item.selectUpTo(e.ctrlKey || e.metaKey);
        } else if (e.ctrlKey || e.metaKey) {
          item.toggleSelect();
        } else {
          tree.setSelectedItems([item.getItemMeta().itemId]);
        }

        item.setFocused();
      },
      onDoubleClick: (_e: React.MouseEvent) => {
        item.primaryAction();

        if (!item.isFolder()) {
          return;
        }

        if (item.isExpanded()) {
          item.collapse();
        } else {
          item.expand();
        }
      },
    }),
  },
};

export default function Other22() {
  const tree = useTree<Item>({
    dataLoader: {
      getChildren: (itemId) => items[itemId].children ?? [],
      getItem: (itemId) => items[itemId],
    },
    features: [
      syncDataLoaderFeature,
      selectionFeature,
      hotkeysCoreFeature,
      doubleClickExpandFeature,
    ],
    getItemName: (item) => item.getItemData().name,
    indent,
    initialState: {
      expandedItems: ["engineering", "frontend", "design-system"],
      selectedItems: ["components"],
    },
    isItemFolder: (item) => (item.getItemData()?.children?.length ?? 0) > 0,
    rootItemId: "company",
  });

  return (
    <div className="flex h-full flex-col gap-2 *:first:grow">
      <Tree indent={indent} tree={tree}>
        {tree.getItems().map((item) => {
          return (
            <TreeItem item={item} key={item.getId()}>
              <TreeItemLabel>
                <span className="flex items-center gap-2">
                  {item.isFolder() &&
                    (item.isExpanded() ? (
                      <FolderOpenIcon className="pointer-events-none size-4 text-muted-foreground" />
                    ) : (
                      <FolderIcon className="pointer-events-none size-4 text-muted-foreground" />
                    ))}
                  {item.getItemName()}
                </span>
              </TreeItemLabel>
            </TreeItem>
          );
        })}
      </Tree>

      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        A tree that opens on double click ∙{" "}
        <a
          className="underline hover:text-foreground"
          href="https://headless-tree.lukasbach.com"
          rel="noopener noreferrer"
          target="_blank"
        >
          API
        </a>
      </p>
    </div>
  );
}
