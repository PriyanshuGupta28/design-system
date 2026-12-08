"use client";

import { CheckIcon, ChevronDownIcon } from "lucide-react";
import { useId, useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/blueprints/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/blueprints/ui/command";
import { Label } from "@/blueprints/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/blueprints/ui/popover";

const frameworks = [
  {
    label: "Cedar",
    value: "next.js",
  },
  {
    label: "Birch",
    value: "sveltekit",
  },
  {
    label: "Maple",
    value: "nuxt.js",
  },
  {
    label: "Willow",
    value: "remix",
  },
  {
    label: "Alder",
    value: "astro",
  },
  {
    label: "Hazel",
    value: "angular",
  },
  {
    label: "Rowan",
    value: "vue",
  },
  {
    label: "Elm",
    value: "react",
  },
  {
    label: "Ash",
    value: "ember",
  },
  {
    label: "Oak",
    value: "gatsby",
  },
  {
    label: "Pine",
    value: "eleventy",
  },
  {
    label: "Fir",
    value: "solid",
  },
  {
    label: "Larch",
    value: "preact",
  },
  {
    label: "Yew",
    value: "qwik",
  },
  {
    label: "Aspen",
    value: "alpine",
  },
  {
    label: "Linden",
    value: "lit",
  },
];

export default function Select46() {
  const id = useId();
  const [open, setOpen] = useState<boolean>(false);
  const [value, setValue] = useState<string>("");

  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Dropdown with lookup</Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger asChild>
          <Button
            aria-expanded={open}
            className="w-full justify-between border-input bg-background px-3 font-normal outline-none outline-offset-0 hover:bg-background focus-visible:outline-[3px]"
            id={id}
            role="combobox"
            variant="outline"
          >
            <span className={cn("truncate", !value && "text-muted-foreground")}>
              {value
                ? frameworks.find((framework) => framework.value === value)
                    ?.label
                : "Pick a tree"}
            </span>
            <ChevronDownIcon
              aria-hidden="true"
              className="shrink-0 text-muted-foreground/80"
              size={16}
            />
          </Button>
        </PopoverTrigger>
        <PopoverContent
          align="start"
          className="w-full min-w-[var(--radix-popper-anchor-width)] border-input p-0"
        >
          <Command>
            <CommandInput placeholder="Look up a tree..." />
            <CommandList>
              <CommandEmpty>No tree matches.</CommandEmpty>
              <CommandGroup>
                {frameworks.map((framework) => (
                  <CommandItem
                    key={framework.value}
                    onSelect={(currentValue) => {
                      setValue(currentValue === value ? "" : currentValue);
                      setOpen(false);
                    }}
                    value={framework.value}
                  >
                    {framework.label}
                    {value === framework.value && (
                      <CheckIcon className="ml-auto" size={16} />
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
