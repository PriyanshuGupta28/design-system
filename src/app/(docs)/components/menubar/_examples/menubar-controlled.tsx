"use client";

import { useState } from "react";

import {
  Menu,
  Menubar,
  MenubarTrigger,
  MenuCheckboxItem,
  MenuContent,
  MenuGroupLabel,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
} from "@/components";

/** A menubar whose items run actions and change controlled settings. */
export function MenubarControlledExample() {
  const [lastAction, setLastAction] = useState("none");
  const [wordWrap, setWordWrap] = useState(true);
  const [theme, setTheme] = useState("system");

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">
        Last action: {lastAction}. Word wrap {wordWrap ? "on" : "off"}, theme {theme}.
      </p>
      <Menubar aria-label="Editor">
        <Menu>
          <MenubarTrigger>File</MenubarTrigger>
          <MenuContent>
            <MenuItem onClick={() => setLastAction("Save")}>Save</MenuItem>
            <MenuItem onClick={() => setLastAction("Save as")}>Save as…</MenuItem>
          </MenuContent>
        </Menu>
        <Menu>
          <MenubarTrigger>View</MenubarTrigger>
          <MenuContent>
            <MenuCheckboxItem checked={wordWrap} onCheckedChange={setWordWrap}>
              Word wrap
            </MenuCheckboxItem>
            <MenuSeparator />
            <MenuRadioGroup value={theme} onValueChange={setTheme}>
              <MenuGroupLabel>Theme</MenuGroupLabel>
              <MenuRadioItem value="light">Light</MenuRadioItem>
              <MenuRadioItem value="dark">Dark</MenuRadioItem>
              <MenuRadioItem value="system">System</MenuRadioItem>
            </MenuRadioGroup>
          </MenuContent>
        </Menu>
      </Menubar>
    </div>
  );
}
