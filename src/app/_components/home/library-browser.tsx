"use client";

import Link from "next/link";
import { useState } from "react";

import { ButtonLink, ToggleGroup, ToggleGroupItem } from "@/components";

import { ComponentCard } from "../library/component-card";

interface Group {
  title: string;
  items: readonly { title: string; href: string; description?: string }[];
}

/** The component library by group: pick a group, see its drawings. Every card links to its docs page. */
export function LibraryBrowser({ groups, total }: { groups: readonly Group[]; total: number }) {
  const [active, setActive] = useState(groups.find((group) => group.title === "Forms")?.title ?? groups[0]?.title ?? "");
  const group = groups.find((item) => item.title === active) ?? groups[0];

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col items-center gap-4">
        <ToggleGroup
          aria-label="Component group"
          value={[active]}
          onValueChange={(value) => {
            if (value[0]) setActive(value[0]);
          }}
          className="flex-wrap justify-center"
        >
          {groups.map((item) => (
            <ToggleGroupItem key={item.title} value={item.title} size="sm">
              {item.title}
              <span className="ml-1.5 font-mono text-[10px] text-muted-foreground">{item.items.length}</span>
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </div>
      {group ? (
        <ul key={group.title} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 [animation:ds-fade-up_450ms_ease-out_both]">
          {group.items.map((item) => (
            <ComponentCard key={item.href} title={item.title} href={item.href} description={item.description} />
          ))}
        </ul>
      ) : null}
      <div className="flex justify-center">
        <ButtonLink render={<Link href="/components" />} variant="outline">
          All {total} components
        </ButtonLink>
      </div>
    </div>
  );
}
