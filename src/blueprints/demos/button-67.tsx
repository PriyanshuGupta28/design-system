"use client";

import { ChevronDownIcon } from "lucide-react";
import { useState } from "react";
import { Button } from "@/blueprints/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/blueprints/ui/dropdown-menu";

const options = [
  {
    description:
      "Every commit on this branch lands on the target branch as a merge entry.",
    label: "Merge request",
  },
  {
    description:
      "The 6 commits on this branch collapse into a single commit on the target.",
    label: "Squash then merge",
  },
  {
    description:
      "The 6 commits on this branch are replayed on top of the target.",
    label: "Rebase then merge",
  },
];

export default function Button67() {
  const [selectedIndex, setSelectedIndex] = useState("0");

  return (
    <div className="inline-flex divide-x divide-primary-foreground/30 rounded-md shadow-xs rtl:space-x-reverse">
      <Button className="rounded-none shadow-none first:rounded-s-md last:rounded-e-md focus-visible:z-10">
        {options[Number(selectedIndex)].label}
      </Button>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            aria-label="More actions"
            className="rounded-none shadow-none first:rounded-s-md last:rounded-e-md focus-visible:z-10"
            size="icon"
          >
            <ChevronDownIcon aria-hidden="true" size={16} />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="max-w-64 md:max-w-xs"
          side="bottom"
          sideOffset={4}
        >
          <DropdownMenuRadioGroup
            onValueChange={setSelectedIndex}
            value={selectedIndex}
          >
            {options.map((option, index) => (
              <DropdownMenuRadioItem
                className="items-start [&>span]:pt-1.5"
                key={option.label}
                value={String(index)}
              >
                <div className="flex flex-col gap-1">
                  <span className="font-medium text-sm">{option.label}</span>
                  <span className="text-muted-foreground text-xs">
                    {option.description}
                  </span>
                </div>
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
