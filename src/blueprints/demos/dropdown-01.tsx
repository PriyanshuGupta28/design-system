"use client";

import { useState } from "react";
import {
  Button,
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components";
import { ChevronDownIcon } from "@/icons";

const ORDERS = [
  { value: "recent", label: "Most recent" },
  { value: "oldest", label: "Oldest first" },
  { value: "name", label: "Name, A to Z" },
  { value: "size", label: "Largest" },
];

export default function Dropdown01() {
  const [order, setOrder] = useState("recent");
  const current = ORDERS.find((o) => o.value === order)?.label;

  return (
    <Menu>
      <MenuTrigger render={<Button variant="outline" />}>
        <span className="text-muted-foreground">Order:</span> {current}
        <ChevronDownIcon aria-hidden="true" className="size-4 opacity-60" />
      </MenuTrigger>
      <MenuContent align="start">
        <MenuGroup>
          <MenuGroupLabel>Order files by</MenuGroupLabel>
          <MenuRadioGroup onValueChange={setOrder} value={order}>
            {ORDERS.map((o) => (
              <MenuRadioItem key={o.value} value={o.value}>
                {o.label}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
      </MenuContent>
    </Menu>
  );
}
