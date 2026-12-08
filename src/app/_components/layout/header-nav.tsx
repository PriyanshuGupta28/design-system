"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { MAIN_NAV } from "../../_config/site";
import { isActivePath } from "./is-active-path";

interface Pill {
  left: number;
  width: number;
}

/**
 * The header's navigation: a capsule whose lit pill slides to the hovered or
 * focused link and rests on the current page. Plain links underneath, so it
 * works without the pill.
 */
export function HeaderNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const list = useRef<HTMLUListElement>(null);
  const [target, setTarget] = useState<string | null>(null);
  const [pill, setPill] = useState<Pill | null>(null);
  const [ready, setReady] = useState(false);

  const current = MAIN_NAV.find((item) => isActivePath(pathname, item.href))?.href ?? null;
  const shown = target ?? current;

  useLayoutEffect(() => {
    const el = shown ? list.current?.querySelector<HTMLElement>(`[data-href="${shown}"]`) : null;
    setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
  }, [shown]);

  useLayoutEffect(() => {
    const frame = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(frame);
  }, []);

  return (
    <nav aria-label="Main" className={className}>
      <ul
        ref={list}
        onMouseLeave={() => setTarget(null)}
        onBlur={() => setTarget(null)}
        className="relative flex items-center gap-1 rounded-full border bg-surface p-1 shadow-well"
      >
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-1 rounded-full border-y border-secondary-edge bg-secondary bg-secondary-sheen shadow-sm",
            ready && "transition-[left,width,opacity] duration-300 ease-standard",
          )}
          style={{ left: pill?.left ?? 0, width: pill?.width ?? 0, opacity: pill ? 1 : 0 }}
        />
        {MAIN_NAV.map((item) => (
          <li key={item.href} data-href={item.href} className="relative">
            <Link
              href={item.href}
              aria-current={item.href === current ? "page" : undefined}
              onMouseEnter={() => setTarget(item.href)}
              onFocus={() => setTarget(item.href)}
              className={cn(
                "block rounded-full px-3.5 py-1.5 text-sm transition-colors duration-fast",
                item.href === shown ? "text-foreground" : "text-muted-foreground",
              )}
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
