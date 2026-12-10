import Link from "next/link";

import { ButtonLink, ThemeCustomizer, ThemeSwitcher } from "@/components";

import { SITE } from "../../_config/site";
import { Mark } from "../home/marks";
import { HeaderNav } from "./header-nav";
import { HeaderProgress } from "./header-progress";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

/**
 * The site header, laid out like the title block of a drawing: three cells
 * divided by hairlines (brand, index, tools), registration marks where its edge
 * meets the page rails, and a progress line that draws along the bottom edge as
 * you read.
 */
export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 h-header border-b bg-background/85 backdrop-blur-md">
      <div className="relative mx-auto grid h-full w-full max-w-page grid-cols-[auto_1fr_auto] items-stretch border-x border-border">
        <Mark kind="plus" className="absolute bottom-0 left-0 z-10 -translate-x-1/2 translate-y-1/2 bg-background" />
        <Mark kind="plus" className="absolute right-0 bottom-0 z-10 translate-x-1/2 translate-y-1/2 bg-background" />

        {/* Cell 1: brand */}
        <div className="flex items-center gap-2 border-r border-border pr-4 pl-3 md:pr-6 md:pl-6">
          <MobileNav />
          <Link href="/" className="group/brand flex items-center gap-3">
            <Logo className="transition-transform duration-slow ease-standard group-hover/brand:rotate-90 motion-reduce:transition-none" />
            <span className="hidden flex-col leading-none sm:flex">
              <span className="text-sm font-semibold tracking-tight">{SITE.name}</span>
              <span className="mt-1 font-mono text-[10px] tracking-wide text-muted-foreground uppercase">React · sheet 01</span>
            </span>
          </Link>
        </div>

        {/* Cell 2: index */}
        <div className="hidden items-center justify-center md:flex">
          <HeaderNav />
        </div>
        <div className="md:hidden" />

        {/* Cell 3: tools */}
        <div className="flex items-center gap-2 border-l border-border pr-3 pl-3 md:gap-3 md:pr-6 md:pl-6">
          <ButtonLink render={<Link href="/components" />} size="sm" className="hidden sm:inline-flex">
            Get started
          </ButtonLink>
          <span aria-hidden="true" className="hidden h-5 w-px bg-border sm:block" />
          <ThemeCustomizer />
          <ThemeSwitcher />
        </div>
      </div>
      <HeaderProgress />
    </header>
  );
}
