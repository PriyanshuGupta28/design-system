import Link from "next/link";

import { Mark } from "../home/marks";
import { SITE } from "../../_config/site";
import { Logo } from "./logo";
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
    ],
  },
  {
    title: "Built with",
    links: [
      { label: "Base UI", href: "https://base-ui.com", external: true },
      { label: "Tailwind CSS", href: "https://tailwindcss.com", external: true },
      { label: "Next.js", href: "https://nextjs.org", external: true },
    ],
  },
] as const;

type FooterLink = { label: string; href: string; external?: boolean };

/** Fixed on purpose: reading the clock would make the footer dynamic. */
const YEAR = 2026;

export function SiteFooter() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-border">
      <div className="relative mx-auto w-full max-w-page border-x border-border">
        <Mark kind="plus" className="absolute top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2 bg-background" />
        <Mark kind="plus" className="absolute top-0 right-0 z-10 translate-x-1/2 -translate-y-1/2 bg-background" />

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
              <ul className="flex flex-col gap-2.5">
                {(column.links as readonly FooterLink[]).map((link) => {
                  const className =
                    "group/link inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors duration-fast hover:text-foreground focus-visible:text-foreground";
                  const arrow = (
                    <span aria-hidden="true" className="-translate-x-1 opacity-0 transition duration-normal ease-standard group-hover/link:translate-x-0 group-hover/link:opacity-100 motion-reduce:transition-none">
                      {link.external ? "↗" : "→"}
                    </span>
                  );
                  return (
                    <li key={link.href}>
                      {link.external ? (
                        <a href={link.href} target="_blank" rel="noreferrer" className={className}>
                          {link.label}
                          {arrow}
                        </a>
                      ) : (
                        <Link href={link.href} className={className}>
                          {link.label}
                          {arrow}
                        </Link>
                      )}
                    </li>
                  );
                })}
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
          <a href="#main-content" className="font-mono text-xs text-muted-foreground transition-colors duration-fast hover:text-foreground">
            Back to top ↑
          </a>
          <Mark kind="plus" className="absolute top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2 bg-background" />
          <Mark kind="plus" className="absolute top-0 right-0 z-10 translate-x-1/2 -translate-y-1/2 bg-background" />
        </div>
      </div>
    </footer>
  );
}
