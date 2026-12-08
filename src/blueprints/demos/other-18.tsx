"use client";

import {
  createOnDropHandler,
  dragAndDropFeature,
  hotkeysCoreFeature,
  keyboardDragAndDropFeature,
  selectionFeature,
  syncDataLoaderFeature,
} from "@headless-tree/core";
import { AssistiveTreeDescription, useTree } from "@headless-tree/react";
import { FolderIcon, FolderOpenIcon } from "lucide-react";
import { useState } from "react";
import {
  Tree,
  TreeDragLine,
  TreeItem,
  TreeItemLabel,
} from "@/blueprints/ui/tree";

interface Item {
  name: string;
  children?: string[];
}

const initialItems: Record<string, Item> = {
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

export default function Other18() {
  const [items, setItems] = useState(initialItems);

  const tree = useTree<Item>({
    canReorder: true,
    dataLoader: {
      getChildren: (itemId) => items[itemId].children ?? [],
      getItem: (itemId) => items[itemId],
    },
    features: [
      syncDataLoaderFeature,
      selectionFeature,
      hotkeysCoreFeature,
      dragAndDropFeature,
      keyboardDragAndDropFeature,
    ],
    getItemName: (item) => item.getItemData().name,
    indent,
    initialState: {
      expandedItems: ["engineering", "frontend", "design-system"],
      selectedItems: ["components"],
    },
    isItemFolder: (item) => (item.getItemData()?.children?.length ?? 0) > 0,
    onDrop: createOnDropHandler((parentItem, newChildrenIds) => {
      setItems((prevItems) => ({
        ...prevItems,
        [parentItem.getId()]: {
          ...prevItems[parentItem.getId()],
          children: newChildrenIds,
        },
      }));
    }),
    rootItemId: "company",
  });

  return (
    <div className="flex h-full flex-col gap-2 *:first:grow">
      <Tree indent={indent} tree={tree}>
        <AssistiveTreeDescription tree={tree} />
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
        <TreeDragLine />
      </Tree>

      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        A tree you can multi-select and reorder ∙{" "}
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
