"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

import { DOCS_NAV } from "../../_config/docs-navigation";
import { isActivePath } from "./is-active-path";

interface DocsNavProps {
  /** Called after a link is chosen (e.g. to close the mobile drawer). */
  onNavigate?: () => void;
  className?: string;
}

/** Grouped docs links with the current page marked. Desktop sidebar + mobile drawer. */
export function DocsNav({ onNavigate, className }: DocsNavProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Documentation" className={cn("flex flex-col gap-6", className)}>
      {DOCS_NAV.map((section) => (
        <div key={section.title} className="flex flex-col gap-1">
          <h2 className="px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
            {section.title}
          </h2>
          <ul className="flex flex-col gap-0.5">
            {section.items.map((item) => {
              const active = isActivePath(pathname, item.href, { exact: true });
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "block rounded-md px-3 py-1.5 text-sm transition-colors duration-fast",
                      active
                        ? "bg-muted font-medium text-foreground"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground",
                    )}
                  >
                    {item.title}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
