"use client";

import { useState } from "react";

import {
  Button,
  Menu,
  MenuContent,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components";

/** One value out of several. The group label names the choice. */
export function MenuRadioItemsExample() {
  const [sort, setSort] = useState("date");

  return (
    <div className="flex flex-col items-center gap-3">
      <p className="text-sm text-muted-foreground">Sorted by {sort}</p>
      <Menu>
        <MenuTrigger render={<Button variant="outline" />}>Sort</MenuTrigger>
        <MenuContent>
          <MenuRadioGroup value={sort} onValueChange={setSort}>
            <MenuGroupLabel>Sort by</MenuGroupLabel>
            <MenuRadioItem value="name">Name</MenuRadioItem>
            <MenuRadioItem value="date">Date</MenuRadioItem>
            <MenuRadioItem value="size">Size</MenuRadioItem>
          </MenuRadioGroup>
        </MenuContent>
      </Menu>
    </div>
  );
}
