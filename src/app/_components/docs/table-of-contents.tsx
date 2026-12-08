"use client";

import { useScrollSpy } from "@/hooks";
import { cn } from "@/lib/utils";

import type { TocItem } from "./docs.types";

interface TableOfContentsProps {
  items: readonly TocItem[];
}

/** "On this page" links with scroll spy: the section being read is highlighted. */
export function TableOfContents({ items }: TableOfContentsProps) {
  const activeId = useScrollSpy(items.map((item) => item.id));

  if (items.length === 0) return null;

  return (
    <nav aria-labelledby="toc-heading" className="flex flex-col gap-2">
      <h2 id="toc-heading" className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        On this page
      </h2>
      <ul className="flex flex-col border-l">
        {items.map((item) => {
          const active = item.id === activeId;
          return (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                aria-current={active ? "location" : undefined}
                className={cn(
                  "-ml-px block border-l py-1 pl-3 text-sm transition-colors duration-fast",
                  active
                    ? "border-primary font-medium text-foreground"
                    : "border-transparent text-muted-foreground hover:text-foreground",
                )}
              >
                {item.title}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
