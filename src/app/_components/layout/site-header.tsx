import Link from "next/link";

import { ButtonLink, ThemeSwitcher } from "@/components";

import { SITE } from "../../_config/site";
import { HeaderNav } from "./header-nav";
import { Logo } from "./logo";
import { MobileNav } from "./mobile-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 h-header border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto grid h-full w-full max-w-page grid-cols-[1fr_auto_1fr] items-center gap-4 px-4 md:px-6">
        <div className="flex items-center gap-2">
          <MobileNav />
          <Link href="/" className="flex items-center gap-2.5 rounded-md text-sm font-semibold tracking-tight">
            <Logo />
            <span className="hidden sm:inline">{SITE.name}</span>
          </Link>
        </div>
        <HeaderNav className="hidden md:block" />
        <div className="col-start-3 flex items-center justify-end gap-2">
          <ButtonLink render={<Link href="/components" />} size="sm" className="hidden sm:inline-flex">
            Get started
          </ButtonLink>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  );
}
