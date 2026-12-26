import Link from "next/link";

import { cn } from "@/lib/utils";

import { Mark } from "../home/marks";
import { DEVSLOKA_PRODUCTS, MAKER, SITE } from "../../_config/site";
import { HeaderTile } from "./header-tile";
import { Logo } from "./logo";
import { SiteLink } from "./site-link";
import { Wordmark } from "./wordmark";

const COLUMNS = [
  {
    title: "Library",
    links: [
      { label: "Overview", href: "/components" },
      { label: "Button", href: "/components/button" },
      { label: "Card", href: "/components/card" },
      { label: "Switch", href: "/components/switch" },
      { label: "Slider", href: "/components/slider" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "All components", href: "/components" },
      { label: "Blueprints", href: "/blueprints" },
      { label: "Colours", href: "/docs/colors" },
      { label: "Typography", href: "/docs/typography" },
      { label: "MCP server", href: "/docs/mcp" },
      { label: "Agent skill", href: "/docs/skill" },
    ],
  },
  {
    title: "Built with",
    links: [
      { label: "Base UI", href: "https://base-ui.com" },
      { label: "Tailwind CSS", href: "https://tailwindcss.com" },
      { label: "Next.js", href: "https://nextjs.org" },
    ],
  },
] as const;

/**
 * Footer links have no arrows and nothing slides. The word under the pointer
 * turns into a solid block, the same material as the header's logo tile. The
 * padding is pulled back out with a margin so the words stay on the column edge.
 */
const linkBlock =
  "-mx-1.5 rounded-sm px-1.5 py-0.5 text-muted-foreground hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** Fixed on purpose: reading the clock would make the footer dynamic. */
const YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border">
      <div className="relative mx-auto w-full max-w-page border-x border-border">
        <Mark kind="plus" className="absolute top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2 bg-background" />
        <Mark kind="plus" className="absolute top-0 right-0 z-10 translate-x-1/2 -translate-y-1/2 bg-background" />

        {/* Our other products. A whole cell turns solid under the pointer, like the links below. */}
        <section aria-labelledby="devsloka-heading" className="border-b">
          <h2 id="devsloka-heading" className="px-4 pt-10 pb-6 text-2xl font-semibold tracking-tight md:px-6">
            More from Devsloka, also free
          </h2>
          <ul className="grid divide-y border-t md:grid-cols-3 md:divide-x md:divide-y-0">
            {DEVSLOKA_PRODUCTS.map((product) => (
              <li key={product.href}>
                <SiteLink
                  href={product.href}
                  className="group/product flex h-full items-center gap-4 px-4 py-6 hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-primary-foreground md:px-6 md:py-8"
                >
                  <HeaderTile
                    href={product.href}
                    className="size-14 group-hover/product:bg-primary-foreground group-hover/product:text-primary group-focus-visible/product:bg-primary-foreground group-focus-visible/product:text-primary"
                  />
                  <span className="flex min-w-0 flex-col">
                    <span className="text-lg font-semibold tracking-tight">{product.title}</span>
                    <span className="text-sm text-muted-foreground group-hover/product:text-primary-foreground group-focus-visible/product:text-primary-foreground">{product.description}</span>
                    <span className="mt-1 font-mono text-xs">{new URL(product.href).host}</span>
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </section>

        <div className="grid gap-12 px-4 pt-16 pb-6 md:px-6 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
          <div className="flex max-w-sm flex-col gap-5">
            <Link href="/" className="flex w-fit items-center gap-2.5 text-sm font-semibold tracking-tight">
              <Logo />
              {SITE.name}
            </Link>
            <p className="text-2xl leading-tight font-semibold tracking-tight text-balance">Components you can redraw in a minute.</p>
            <p className="inline-flex w-fit items-center gap-2 border px-2.5 py-1 font-mono text-xs text-muted-foreground">
              <span aria-hidden="true" className="size-1.5 animate-blink rounded-full bg-foreground" />
              Open source · square by default
            </p>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-4">
              <h2 className="font-mono text-xs tracking-wide text-muted-foreground uppercase">{column.title}</h2>
              <ul className="flex flex-col gap-1.5">
                {column.links.map((link) => (
                  <li key={link.href} className="flex">
                    <SiteLink href={link.href} className={cn(linkBlock, "text-sm")}>
                      {link.label}
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="px-4 md:px-6">
          <Wordmark />
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-5 md:px-6">
          <p className="font-mono text-xs text-muted-foreground">
            © {YEAR} {SITE.name}. Light from above. Tokens all the way down.
          </p>
          <p className="font-mono text-xs text-muted-foreground">
            Made by{" "}
            <SiteLink href={MAKER.href} className={cn(linkBlock, "mx-0 text-foreground")}>
              {MAKER.title}
            </SiteLink>
          </p>
          <a href="#main-content" className={cn(linkBlock, "font-mono text-xs")}>
            Back to top
          </a>
          <Mark kind="plus" className="absolute top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2 bg-background" />
          <Mark kind="plus" className="absolute top-0 right-0 z-10 translate-x-1/2 -translate-y-1/2 bg-background" />
        </div>
      </div>
    </footer>
  );
}
