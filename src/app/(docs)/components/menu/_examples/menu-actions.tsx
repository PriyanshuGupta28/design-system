"use client";

import { useState } from "react";

import {
  Button,
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components";

/** Items run their action in onClick; the menu closes afterwards. */
export function MenuActionsExample() {
  const [lastAction, setLastAction] = useState("none");

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">Last action: {lastAction}</p>
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>Actions</MenuTrigger>
        <MenuContent>
          <MenuItem onClick={() => setLastAction("Copy")}>Copy</MenuItem>
          <MenuItem onClick={() => setLastAction("Paste")}>Paste</MenuItem>
          <MenuSeparator />
          <MenuItem tone="danger" onClick={() => setLastAction("Delete")}>
            Delete
          </MenuItem>
        </MenuContent>
      </Menu>
    </div>
  );
}
