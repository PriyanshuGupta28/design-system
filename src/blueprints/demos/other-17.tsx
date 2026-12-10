"use client";

import { hotkeysCoreFeature, syncDataLoaderFeature } from "@headless-tree/core";
import { useTree } from "@headless-tree/react";
import { FileIcon, FolderIcon, FolderOpenIcon } from "lucide-react";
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

export default function Other17() {
  const tree = useTree<Item>({
    dataLoader: {
      getChildren: (itemId) => items[itemId].children ?? [],
      getItem: (itemId) => items[itemId],
    },
    features: [syncDataLoaderFeature, hotkeysCoreFeature],
    getItemName: (item) => item.getItemData().name,
    indent,
    initialState: {
      expandedItems: ["engineering", "frontend", "design-system"],
    },
    isItemFolder: (item) => (item.getItemData()?.children?.length ?? 0) > 0,
    rootItemId: "company",
  });

  return (
    <div className="flex h-full flex-col gap-2 *:first:grow">
      <div>
        <Tree
          className="relative before:absolute before:inset-0 before:-ms-1 before:bg-[repeating-linear-gradient(to_right,transparent_0,transparent_calc(var(--tree-indent)-1px),var(--color-border)_calc(var(--tree-indent)-1px),var(--color-border)_calc(var(--tree-indent)))]"
          indent={indent}
          tree={tree}
        >
          {tree.getItems().map((item) => {
            return (
              <TreeItem item={item} key={item.getId()}>
                <TreeItemLabel className="relative before:absolute before:inset-x-0 before:-inset-y-0.5 before:-z-10 before:bg-background">
                  <span className="-order-1 flex flex-1 items-center gap-2">
                    {item.isFolder() ? (
                      item.isExpanded() ? (
                        <FolderOpenIcon className="pointer-events-none size-4 text-muted-foreground" />
                      ) : (
                        <FolderIcon className="pointer-events-none size-4 text-muted-foreground" />
                      )
                    ) : (
                      <FileIcon className="pointer-events-none size-4 text-muted-foreground" />
                    )}
                    {item.getItemName()}
                  </span>
                </TreeItemLabel>
              </TreeItem>
            );
          })}
        </Tree>
      </div>

      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        A tree with the caret on the right ∙{" "}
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
