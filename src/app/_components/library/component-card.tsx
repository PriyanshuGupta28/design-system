import Link from "next/link";

import { Card } from "@/components";

import { CornerMarks } from "../home/marks";
import { ComponentThumbnail } from "./component-thumbnails";

/**
 * One component in the library grid: a line drawing of it on a faint grid,
 * its name and what it does. The whole card is one link (the title is
 * stretched over it) and the drawing is decorative. Registration marks
 * appear on hover and keyboard focus. Outline card: the grid stays the page's black (or white).
 */
export function ComponentCard({ title, href, description }: { title: string; href: string; description?: string }) {
  const slug = href.split("/").pop() ?? "";
  return (
    <li className="group/tile relative flex">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-normal ease-standard group-focus-within/tile:opacity-100 group-hover/tile:opacity-100"
      >
        <CornerMarks kinds={["plus", "plus", "plus", "plus"]} />
      </div>
      <Card variant="outline" className="w-full gap-0 [--card-padding:calc(var(--spacing)*3)] transition-transform duration-normal ease-standard group-hover/tile:-translate-y-0.5">
        <div
          aria-hidden="true"
          className="relative flex h-36 items-center justify-center overflow-hidden rounded-lg border bg-background p-3 shadow-well"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-50"
            style={{
              backgroundImage:
                "linear-gradient(to right, var(--ds-color-border) 1px, transparent 1px), linear-gradient(to bottom, var(--ds-color-border) 1px, transparent 1px)",
              backgroundSize: "16px 16px",
              maskImage: "radial-gradient(ellipse at center, black 15%, transparent 75%)",
            }}
          />
          <div className="relative flex h-full w-full items-center justify-center transition-transform duration-slow ease-standard group-hover/tile:scale-105">
            <ComponentThumbnail slug={slug} />
          </div>
        </div>
        <div className="flex flex-col items-center gap-1 px-1 pt-3 pb-1 text-center">
          <h3 className="font-medium tracking-tight">
            <Link
              href={href}
              className="rounded-sm after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-ring"
            >
              {title}
            </Link>
          </h3>
          {description ? <p className="text-sm text-pretty text-muted-foreground">{description}</p> : null}
        </div>
      </Card>
    </li>
  );
}
