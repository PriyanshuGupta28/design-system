"use client";

import {
  BlocksIcon,
  BrainIcon,
  ChevronDownIcon,
  CpuIcon,
  DatabaseIcon,
  GlobeIcon,
  LayoutIcon,
  LineChartIcon,
  NetworkIcon,
  SearchIcon,
  ServerIcon,
} from "lucide-react";
import { useId, useState } from "react";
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

const items = [
  {
    icon: LineChartIcon,
    label: "Reporting Hub",
    number: 2451,
    value: "analytics platform",
  },
  {
    icon: BrainIcon,
    label: "Assistant Tools",
    number: 1832,
    value: "ai services",
  },
  {
    icon: DatabaseIcon,
    label: "Data Stores",
    number: 1654,
    value: "database systems",
  },
  {
    icon: CpuIcon,
    label: "Processing Pool",
    number: 943,
    value: "compute resources",
  },
  {
    icon: NetworkIcon,
    label: "Connectivity",
    number: 832,
    value: "network services",
  },
  {
    icon: GlobeIcon,
    label: "Site Hosting",
    number: 654,
    value: "web services",
  },
  {
    icon: SearchIcon,
    label: "Health Checks",
    number: 432,
    value: "monitoring tools",
  },
  {
    icon: ServerIcon,
    label: "Machine Care",
    number: 321,
    value: "server management",
  },
  {
    icon: BlocksIcon,
    label: "Foundations",
    number: 234,
    value: "infrastructure",
  },
  {
    icon: LayoutIcon,
    label: "Interface Kits",
    number: 123,
    value: "frontend services",
  },
];

export default function Select50() {
  const id = useId();
  const [open, setOpen] = useState<boolean>(false);
  const [value, setValue] = useState<string>("");

  return (
    <div className="*:not-first:mt-2">
      <Label htmlFor={id}>Choices with icon and count</Label>
      <Popover onOpenChange={setOpen} open={open}>
        <PopoverTrigger asChild>
          <Button
            aria-expanded={open}
            className="w-full justify-between border-input bg-background px-3 font-normal outline-none outline-offset-0 hover:bg-background focus-visible:outline-[3px]"
            id={id}
            role="combobox"
            variant="outline"
          >
            {value ? (
              <span className="flex min-w-0 items-center gap-2">
                {(() => {
                  const selectedItem = items.find(
                    (item) => item.value === value,
                  );
                  if (selectedItem) {
                    const Icon = selectedItem.icon;
                    return <Icon className="size-4 text-muted-foreground" />;
                  }
                  return null;
                })()}
                <span className="truncate">
                  {items.find((item) => item.value === value)?.label}
                </span>
              </span>
            ) : (
              <span className="text-muted-foreground">
                Pick a product area
              </span>
            )}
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
            <CommandInput placeholder="Look up areas..." />
            <CommandList>
              <CommandEmpty>No area matches.</CommandEmpty>
              <CommandGroup>
                {items.map((item) => (
                  <CommandItem
                    className="flex items-center justify-between"
                    key={item.value}
                    onSelect={(currentValue) => {
                      setValue(currentValue === value ? "" : currentValue);
                      setOpen(false);
                    }}
                    value={item.value}
                  >
                    <div className="flex items-center gap-2">
                      <item.icon className="size-4 text-muted-foreground" />
                      {item.label}
                    </div>
                    <span className="text-muted-foreground text-xs">
                      {item.number.toLocaleString()}
                    </span>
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
