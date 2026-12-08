"use client";

import { ListBox, ListBoxItem } from "react-aria-components";
import { Label } from "@/blueprints/ui/label";

export default function Select54() {
  return (
    <div className="*:not-first:mt-2">
      <Label>List with one pick</Label>
      <div className="overflow-hidden rounded-md border border-input">
        <ListBox
          aria-label="Choose a tree"
          className="space-y-1 bg-background p-1 text-sm shadow-xs transition-[color,box-shadow]"
          defaultSelectedKeys={["svelte"]}
          selectionMode="single"
        >
          <ListBoxItem
            className="relative rounded px-2 py-1.5 outline-none data-disabled:cursor-not-allowed data-focus-visible:border-ring data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-disabled:opacity-50 data-focus-visible:ring-[3px] data-focus-visible:ring-ring/50"
            id="react"
          >
            Birch
          </ListBoxItem>
          <ListBoxItem
            className="relative rounded px-2 py-1.5 outline-none data-disabled:cursor-not-allowed data-focus-visible:border-ring data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-disabled:opacity-50 data-focus-visible:ring-[3px] data-focus-visible:ring-ring/50"
            id="vue"
          >
            Alder
          </ListBoxItem>
          <ListBoxItem
            className="relative rounded px-2 py-1.5 outline-none data-disabled:cursor-not-allowed data-focus-visible:border-ring data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-disabled:opacity-50 data-focus-visible:ring-[3px] data-focus-visible:ring-ring/50"
            id="angular"
            isDisabled
          >
            Hazel
          </ListBoxItem>
          <ListBoxItem
            className="relative rounded px-2 py-1.5 outline-none data-disabled:cursor-not-allowed data-focus-visible:border-ring data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground data-disabled:opacity-50 data-focus-visible:ring-[3px] data-focus-visible:ring-ring/50"
            id="svelte"
          >
            Willow
          </ListBoxItem>
        </ListBox>
      </div>
      <p
        aria-live="polite"
        className="mt-2 text-muted-foreground text-xs"
        role="region"
      >
        Powered by{" "}
        <a
          className="underline hover:text-foreground"
          href="https://react-spectrum.adobe.com/react-aria/ListBox.html"
          rel="noreferrer noopener nofollow"
          target="_blank"
        >
          React Aria
        </a>
      </p>
    </div>
  );
}
