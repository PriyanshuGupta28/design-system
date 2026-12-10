"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef, useState } from "react";

import { cn } from "@/lib/utils";

import { MAIN_NAV } from "../../_config/site";
import { isActivePath } from "./is-active-path";

interface Frame {
  left: number;
  width: number;
}

/**
 * The header's navigation: plain words with room around them, and one
 * dimension line (a hairline with a tick at each end) that measures the
 * hovered or focused link and rests under the current page, sliding between
 * them. Plain links underneath, so it works without the line.
 */
export function HeaderNav({ className }: { className?: string }) {
  const pathname = usePathname();
  const list = useRef<HTMLUListElement>(null);
  const [target, setTarget] = useState<string | null>(null);
  const [frame, setFrame] = useState<Frame | null>(null);
  const [ready, setReady] = useState(false);

  const current = MAIN_NAV.find((item) => isActivePath(pathname, item.href))?.href ?? null;
  const shown = target ?? current;

  useLayoutEffect(() => {
    const item = shown ? list.current?.querySelector<HTMLElement>(`[data-href="${shown}"]`) : null;
    const text = item?.querySelector<HTMLElement>("[data-text]");
    setFrame(item && text ? { left: item.offsetLeft + text.offsetLeft, width: text.offsetWidth } : null);
  }, [shown]);

  useLayoutEffect(() => {
    const id = window.requestAnimationFrame(() => setReady(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  return (
    <nav aria-label="Main" className={className}>
      <ul ref={list} onMouseLeave={() => setTarget(null)} onBlur={() => setTarget(null)} className="relative flex items-center gap-4">
        <span
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute bottom-2 h-[7px] border-x border-foreground",
            ready && "transition-[left,width,opacity] duration-300 ease-standard motion-reduce:transition-none",
          )}
          style={{ left: frame?.left ?? 0, width: frame?.width ?? 0, opacity: frame ? 1 : 0 }}
        >
          <i className="absolute inset-x-0 top-1/2 h-px bg-foreground" />
        </span>
        {MAIN_NAV.map((item) => (
          <li key={item.href} data-href={item.href} className="relative">
            <Link
              href={item.href}
              aria-current={item.href === current ? "page" : undefined}
              onMouseEnter={() => setTarget(item.href)}
              onFocus={() => setTarget(item.href)}
              className={cn(
                "block px-5 pt-3 pb-4 text-sm transition-colors duration-fast focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-ring",
                item.href === shown ? "text-foreground" : "text-muted-foreground",
              )}
            >
              <span data-text className="inline-block">
                {item.title}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
