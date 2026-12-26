"use client";

import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";

import { DEVSLOKA_PRODUCTS } from "../../_config/site";
import { SiteLink } from "./site-link";

const [PRODUCT] = DEVSLOKA_PRODUCTS;

/**
 * A strip above the header on the home page for our animated library. It
 * scrolls away; the header stays. Pointing at it makes the word "animated" do
 * what it says, letter by letter.
 */
export function TopBanner() {
  if (usePathname() !== "/") return null;

  return (
    <aside aria-label="Announcement">
      <SiteLink
        href={PRODUCT.href}
        className="group/banner flex min-h-10 flex-wrap items-center justify-center gap-x-3 bg-primary px-4 py-2 text-center text-sm text-primary-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary-foreground"
      >
        <span>
          Free{" "}
          <span aria-hidden="true">
            {[..."animated"].map((letter, i) => (
              <span key={i} className="inline-block motion-safe:group-hover/banner:animate-hop motion-safe:group-focus-visible/banner:animate-hop" style={{ "--hop-delay": `${i * 45}ms` } as CSSProperties}>
                {letter}
              </span>
            ))}
          </span>
          <span className="sr-only">animated</span> React components
        </span>
        <span className="font-semibold underline underline-offset-4">ui.devsloka.in</span>
      </SiteLink>
    </aside>
  );
}
