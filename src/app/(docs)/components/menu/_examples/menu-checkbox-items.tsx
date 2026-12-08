"use client";

import { useState } from "react";

import {
  Button,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuTrigger,
} from "@/components";

/** Checkbox items toggle a setting and keep the menu open. */
export function MenuCheckboxItemsExample() {
  const [showToolbar, setShowToolbar] = useState(true);
  const [showStatusBar, setShowStatusBar] = useState(false);

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">
        Toolbar {showToolbar ? "on" : "off"}, status bar {showStatusBar ? "on" : "off"}
      </p>
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>View</MenuTrigger>
        <MenuContent>
          <MenuCheckboxItem checked={showToolbar} onCheckedChange={setShowToolbar}>
            Toolbar
          </MenuCheckboxItem>
          <MenuCheckboxItem checked={showStatusBar} onCheckedChange={setShowStatusBar}>
            Status bar
          </MenuCheckboxItem>
        </MenuContent>
      </Menu>
    </div>
  );
}
