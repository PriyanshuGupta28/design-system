import Link from "next/link";

import { Mark } from "../home/marks";
import { SITE } from "../../_config/site";
import { Logo } from "./logo";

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

export function SiteFooter() {
  return (
    <footer className="relative mt-auto border-t border-border">
      <div className="relative mx-auto w-full max-w-page border-x border-border">
        <Mark kind="plus" className="absolute top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2 bg-background" />
        <Mark kind="plus" className="absolute top-0 right-0 z-10 translate-x-1/2 -translate-y-1/2 bg-background" />

        <div className="grid gap-10 px-4 py-14 md:px-6 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div className="flex max-w-xs flex-col gap-4">
            <Link href="/" className="flex w-fit items-center gap-2.5 rounded-md text-sm font-semibold tracking-tight">
              <Logo />
              {SITE.name}
            </Link>
            <p className="text-sm text-pretty text-muted-foreground">
              Accessible components with a structure plain enough for people and AI agents to extend.
            </p>
          </div>
          {COLUMNS.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
              <h2 className="font-mono text-xs tracking-wide text-muted-foreground uppercase">{column.title}</h2>
              <ul className="flex flex-col gap-2">
                {(column.links as readonly FooterLink[]).map((link) => (
                  <li key={link.href}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noreferrer"
                        className="rounded-sm text-sm text-muted-foreground transition-colors duration-fast hover:text-foreground"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="rounded-sm text-sm text-muted-foreground transition-colors duration-fast hover:text-foreground"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="relative flex flex-wrap items-center justify-between gap-3 border-t border-border px-4 py-5 md:px-6">
          <p className="font-mono text-xs text-muted-foreground">Light from above. Tokens all the way down.</p>
          <p className="font-mono text-xs text-muted-foreground">{SITE.name}</p>
          <Mark kind="plus" className="absolute top-0 left-0 z-10 -translate-x-1/2 -translate-y-1/2 bg-background" />
          <Mark kind="plus" className="absolute top-0 right-0 z-10 translate-x-1/2 -translate-y-1/2 bg-background" />
        </div>
      </div>
    </footer>
  );
}
