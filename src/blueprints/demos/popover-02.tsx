"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Checkbox,
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "@/components";

const labels = ["Design", "Research", "Engineering", "Writing"];

export default function Popover02() {
  const [selected, setSelected] = useState<string[]>(["Design"]);

  const toggle = (label: string, checked: boolean) =>
    setSelected((prev) =>
      checked ? [...prev, label] : prev.filter((item) => item !== label),
    );

  return (
    <Popover>
      <PopoverTrigger render={<Button variant="outline" />}>
        Topics
        <Badge variant="secondary">{selected.length}</Badge>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-56">
        <PopoverTitle>Show topics</PopoverTitle>
        <ul className="mt-3 flex flex-col gap-2">
          {labels.map((label) => (
            <li key={label}>
              <label className="flex items-center gap-2 text-sm">
                <Checkbox
                  checked={selected.includes(label)}
                  onCheckedChange={(checked) => toggle(label, checked)}
                />
                {label}
              </label>
            </li>
          ))}
        </ul>
        <Button
          className="mt-3 w-full"
          onClick={() => setSelected([])}
          size="sm"
          variant="ghost"
        >
          Clear selection
        </Button>
      </PopoverContent>
    </Popover>
  );
}
