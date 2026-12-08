"use client";

import {
  checkboxesFeature,
  hotkeysCoreFeature,
  selectionFeature,
  syncDataLoaderFeature,
} from "@headless-tree/core";
import { useTree } from "@headless-tree/react";
import { FileIcon, FolderIcon, FolderOpenIcon } from "lucide-react";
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

export default function Checkbox26() {
  const tree = useTree<Item>({
    canCheckFolders: true,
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
    <div className="flex h-full flex-col gap-2 *:first:grow">
      <div>
        <Tree
          className="relative before:absolute before:inset-0 before:ms-4.5 before:bg-[repeating-linear-gradient(to_right,transparent_0,transparent_calc(var(--tree-indent)-1px),var(--border)_calc(var(--tree-indent)-1px),var(--border)_calc(var(--tree-indent)))]"
          indent={indent}
          tree={tree}
        >
          {tree.getItems().map((item) => {
            return (
              <div
                className="flex items-center gap-1.5 not-last:pb-0.5"
                key={item.getId()}
              >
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
                <TreeItem className="flex-1 not-last:pb-0" item={item}>
                  <TreeItemLabel className="relative before:absolute before:inset-x-0 before:-inset-y-0.5 before:-z-10 before:bg-background">
                    <span className="flex items-center gap-2">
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
              </div>
            );
          })}
        </Tree>
      </div>

      <div className="space-y-2">
        <p
          aria-live="polite"
          className="mt-2 text-muted-foreground text-xs"
          role="region"
        >
          Hierarchy where folders can be ticked ∙{" "}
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
