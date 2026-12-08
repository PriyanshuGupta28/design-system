"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";
import { BLUEPRINT_CATEGORIES } from "@/blueprints/registry";

import { isActivePath } from "../layout/is-active-path";

/** Category links for the blueprints pages (sidebar on lg+, stacked on small screens). */
export function BlueprintsNav({ className }: { className?: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label="Blueprint categories" className={cn("flex flex-col gap-1", className)}>
      <Link
        href="/blueprints"
        aria-current={pathname === "/blueprints" ? "page" : undefined}
        className={cn(
          "block rounded-md px-3 py-1.5 text-sm transition-colors duration-fast",
          pathname === "/blueprints"
            ? "bg-muted font-medium text-foreground"
            : "text-muted-foreground hover:bg-muted hover:text-foreground",
        )}
      >
        Overview
      </Link>
      <h2 className="mt-4 px-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Categories
      </h2>
      <ul className="flex flex-col gap-0.5">
        {BLUEPRINT_CATEGORIES.map((category) => {
          const href = `/blueprints/${category.slug}`;
          const active = isActivePath(pathname, href, { exact: true });
          return (
            <li key={category.slug}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center justify-between rounded-md px-3 py-1.5 text-sm transition-colors duration-fast",
                  active
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground",
                )}
              >
                {category.title}
                <span className="text-xs tabular-nums text-muted-foreground">{category.ids.length}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
