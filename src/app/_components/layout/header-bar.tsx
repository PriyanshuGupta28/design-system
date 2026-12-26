"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type KeyboardEvent, useRef, useState } from "react";

import {
  Button,
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIcon,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components";
import { cn } from "@/lib/utils";

import { MAIN_NAV, SITE } from "../../_config/site";
import { DocsNav } from "./docs-nav";
import { HeaderTile } from "./header-tile";
import { HeaderTools } from "./header-tools";
import { isActivePath } from "./is-active-path";
import { LogoMark } from "./logo";
import { SiteLink } from "./site-link";
import { StarButton } from "./star-button";

/** Quiet words; the current one and the one under the pointer are full strength. No fill, no line. */
const WORD = cn(
  "h-10 px-3 font-medium text-muted-foreground hover:text-foreground",
  "hover:bg-transparent data-active:bg-transparent data-active:text-foreground",
  "hover:not-data-disabled:bg-transparent data-popup-open:bg-transparent data-popup-open:text-foreground",
);

/** One of the header's two ink blocks. */
const BLOCK = "on-ink pointer-events-auto flex items-center rounded-lg border border-ink-edge p-1 shadow-lg";

/**
 * Two ink blocks at the edges of the page: the logo at the far left, everything
 * else at the far right, and the page itself in between. Below `lg` the links and
 * the docs pages open in a panel under them.
 */
export function HeaderBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const close = () => setOpen(false);

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !open) return;
    close();
    menuButton.current?.focus();
  };

  return (
    <div
      onKeyDown={onKeyDown}
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) close();
      }}
      className="relative"
    >
      <div className="flex items-center justify-between">
        <Link
          href="/"
          onClick={close}
          aria-current={pathname === "/" ? "page" : undefined}
          className={cn(BLOCK, "gap-3 pr-4 font-semibold tracking-tight")}
        >
          <span className="flex size-10 items-center justify-center rounded-md bg-foreground text-background">
            <LogoMark className="size-7" />
          </span>
          {SITE.name}
        </Link>

        <div className={BLOCK}>
          <NavigationMenu aria-label="Main" className="hidden lg:block">
            <NavigationMenuList className="gap-0">
              {MAIN_NAV.map((entry) =>
                "items" in entry ? (
                  <NavigationMenuItem key={entry.title}>
                    <NavigationMenuTrigger
                      className={cn(WORD, entry.items.some((item) => isActivePath(pathname, item.href)) && "text-foreground")}
                    >
                      {entry.title} <NavigationMenuIcon />
                    </NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <ul className="flex w-72 flex-col">
                        {entry.items.map((item) => (
                          <li key={item.href}>
                            <NavigationMenuLink
                              render={<SiteLink href={item.href} />}
                              active={isActivePath(pathname, item.href)}
                              closeOnClick
                              className="flex-row items-center justify-start gap-3 p-2 data-active:bg-transparent hover:data-active:bg-muted"
                            >
                              <HeaderTile href={item.href} />
                              <span className="flex flex-col">
                                <span className="font-medium">{item.title}</span>
                                <span className="font-normal text-muted-foreground">{item.description}</span>
                              </span>
                            </NavigationMenuLink>
                          </li>
                        ))}
                        {entry.credit ? (
                          <li className="mt-1 border-t pt-1">
                            <NavigationMenuLink
                              render={<SiteLink href={entry.credit.href} />}
                              closeOnClick
                              className="flex-row justify-between p-2 text-muted-foreground hover:text-foreground"
                            >
                              <span>Made by</span>
                              <span className="font-medium text-foreground">{entry.credit.title}</span>
                            </NavigationMenuLink>
                          </li>
                        ) : null}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                ) : (
                  <NavigationMenuItem key={entry.href}>
                    <NavigationMenuLink render={<Link href={entry.href} />} active={isActivePath(pathname, entry.href)} className={WORD}>
                      {entry.title}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ),
              )}
            </NavigationMenuList>
            <NavigationMenuViewport sideOffset={12} className="on-ink border-ink-edge shadow-lg" />
          </NavigationMenu>
          <HeaderTools />
          <StarButton className="ml-2 hidden lg:inline-flex" />
          <Button
            ref={menuButton}
            variant="ghost"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(!open)}
            className="ml-2 bg-foreground text-background hover:not-data-disabled:bg-foreground lg:hidden"
          >
            <span className="w-10">{open ? "Close" : "Menu"}</span>
          </Button>
        </div>
      </div>

      {/* As tall as the screen below the bar, less a margin; the panel inside is as tall as it needs. */}
      <div className="absolute inset-x-0 top-full flex h-below-header flex-col pt-2 pb-3 lg:hidden">
        <div
          id="site-menu"
          inert={!open}
          className={cn(
            "on-ink pointer-events-auto overflow-y-auto overscroll-contain rounded-lg border border-ink-edge px-5 pt-4 pb-8 shadow-lg",
            "transition-all duration-normal ease-standard",
            !open && "invisible -translate-y-2 opacity-0",
          )}
        >
          <nav aria-label="Pages">
            <ul className="mb-6 border-b pb-4">
              {MAIN_NAV.flatMap((entry) => ("items" in entry ? entry.items : [entry])).map((item) => (
                <li key={item.href}>
                  <SiteLink
                    href={item.href}
                    onClick={close}
                    aria-current={isActivePath(pathname, item.href) ? "page" : undefined}
                    className="block py-1.5 text-xl font-semibold tracking-tight text-muted-foreground aria-[current=page]:text-foreground"
                  >
                    {item.title}
                  </SiteLink>
                </li>
              ))}
            </ul>
          </nav>
          <StarButton label="Star on GitHub" onClick={close} className="mb-6 flex w-full" />
          <DocsNav onNavigate={close} className="-mx-3" />
        </div>
      </div>
    </div>
  );
}
