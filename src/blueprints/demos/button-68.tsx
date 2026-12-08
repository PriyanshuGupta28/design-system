"use client";

import {
  expandAllFeature,
  hotkeysCoreFeature,
  selectionFeature,
  syncDataLoaderFeature,
} from "@headless-tree/core";
import { useTree } from "@headless-tree/react";
import {
  FolderIcon,
  FolderOpenIcon,
  ListCollapseIcon,
  ListTreeIcon,
} from "lucide-react";
import { Button } from "@/blueprints/ui/button";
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
    name: "Fieldnote",
  },
  components: { name: "Widgets" },
  content: { name: "Copy" },
  "design-system": {
    children: ["components", "tokens", "guidelines"],
    name: "Style Kit",
  },
  engineering: {
    children: ["frontend", "backend", "platform-team"],
    name: "Product Dev",
  },
  finance: { name: "Accounts" },
  frontend: { children: ["design-system", "web-platform"], name: "Interface" },
  guidelines: { name: "Principles" },
  hr: { name: "People" },
  infrastructure: { name: "Hosting" },
  marketing: { children: ["content", "seo"], name: "Outreach" },
  operations: { children: ["hr", "finance"], name: "Admin" },
  "platform-team": { name: "Core Crew" },
  seo: { name: "Discovery" },
  tokens: { name: "Variables" },
  "web-platform": { name: "Site Core" },
};

const indent = 20;

export default function Button68() {
  const tree = useTree<Item>({
    dataLoader: {
      getChildren: (itemId) => items[itemId].children ?? [],
      getItem: (itemId) => items[itemId],
    },
    features: [
      syncDataLoaderFeature,
      selectionFeature,
      hotkeysCoreFeature,
      expandAllFeature,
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
    <div className="flex h-full flex-col gap-2 *:nth-2:grow">
      <div className="flex items-center gap-2">
        <Button onClick={() => tree.expandAll()} size="sm" variant="outline">
          <ListTreeIcon
            aria-hidden="true"
            className="-ms-1 opacity-60"
            size={16}
          />
          Open all
        </Button>
        <Button onClick={tree.collapseAll} size="sm" variant="outline">
          <ListCollapseIcon
            aria-hidden="true"
            className="-ms-1 opacity-60"
            size={16}
          />
          Close all
        </Button>
      </div>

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
                  {item.isFolder() && (
                    <span className="-ms-1 text-muted-foreground">
                      {`(${item.getChildren().length})`}
                    </span>
                  )}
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
        Outline with open and close all controls ∙{" "}
        <a
          className="underline hover:text-foreground"
          href="https://headless-tree.lukasbach.com/"
          rel="noopener noreferrer"
          target="_blank"
        >
          Docs
        </a>
      </p>
    </div>
  );
}
