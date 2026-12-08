"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components";

const STATUSES = ["Open", "In review", "Blocked", "Done"];

export default function Dropdown03() {
  const [picked, setPicked] = useState<string[]>(["Open", "In review"]);

  const toggle = (status: string, on: boolean) =>
    setPicked((prev) =>
      on ? [...prev, status] : prev.filter((item) => item !== status),
    );

  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>
        Status filter
        <Badge variant="secondary">{picked.length}</Badge>
      </MenuTrigger>
      <MenuContent align="start">
        <MenuGroup>
          <MenuGroupLabel>Show tasks that are</MenuGroupLabel>
          {STATUSES.map((status) => (
            <MenuCheckboxItem
              checked={picked.includes(status)}
              key={status}
              onCheckedChange={(on) => toggle(status, on)}
            >
              {status}
            </MenuCheckboxItem>
          ))}
        </MenuGroup>
        <MenuSeparator />
        <MenuItem disabled={picked.length === 0} onClick={() => setPicked([])}>
          Clear selection
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
