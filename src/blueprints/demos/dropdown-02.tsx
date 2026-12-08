"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuItem,
  MenuTrigger,
} from "@/components";
import { ChevronsUpDownIcon, PlusIcon } from "@/icons";

const SPACES = [
  { value: "northwind", name: "Northwind", note: "12 members" },
  { value: "lumen", name: "Lumen Studio", note: "4 members" },
  { value: "fieldnote", name: "Fieldnote", note: "Personal" },
];

export default function Dropdown02() {
  const [space, setSpace] = useState("northwind");
  const active = SPACES.find((s) => s.value === space);

  return (
    <Menu>
      <MenuTrigger render={<Button className="w-56 justify-between" variant="outline" />}>
        <span className="truncate">{active?.name}</span>
        <ChevronsUpDownIcon aria-hidden="true" className="size-4 opacity-60" />
      </MenuTrigger>
      <MenuContent align="start" className="w-64">
        <MenuRadioGroup onValueChange={setSpace} value={space}>
          {SPACES.map((s) => (
            <MenuRadioItem key={s.value} value={s.value}>
              <span className="flex w-full items-center justify-between gap-3">
                <span className="flex flex-col">
                  <span className="text-sm font-medium">{s.name}</span>
                  <span className="text-xs text-muted-foreground">{s.note}</span>
                </span>
                {s.value === "fieldnote" && <Badge variant="secondary">Free</Badge>}
              </span>
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuItem>
          <PlusIcon aria-hidden="true" className="size-4 opacity-60" />
          Create workspace
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
