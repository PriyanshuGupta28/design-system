import { cn } from "@/lib/utils";
import { BLUEPRINT_LAYOUT } from "@/blueprints/layout";
import { BlueprintLoader } from "@/blueprints/blueprint-loader";

import { ViewCode } from "./view-code";

/** One example: the live component on a stage, with "View code" (a modal with the install command) on the right of its header. */
export function BlueprintCard({ id }: { id: string }) {
  const label = id.split("-").map((part) => part[0]?.toUpperCase() + part.slice(1)).join(" ");
  const listed = BLUEPRINT_LAYOUT[id] ?? {};
  // The three blueprints at the top of each category (-01..-03) are our own and have no
  // upstream entry: they are always centred.
  const layout = /-0[1-3]$/.test(id) ? { style: 1 as const, ...listed } : listed;

  return (
    <figure
      id={id}
      className={cn(
        "flex min-w-0 scroll-mt-header flex-col overflow-hidden rounded-lg border",
        // Origin's 12-column gallery: three to a row by default, two or one for wide examples.
        layout.span === 3
          ? "col-span-12"
          : layout.span === 2
            ? "col-span-12 xl:col-span-6"
            : "col-span-12 sm:col-span-6 xl:col-span-4",
      )}
    >
      <figcaption className="flex items-center justify-between gap-2 border-b bg-surface py-1.5 pr-2 pl-4 text-xs text-muted-foreground">
        <span className="flex min-w-0 items-baseline gap-2">
          <span className="font-medium text-foreground">{label}</span>
          <span className="truncate font-mono">{id}</span>
        </span>
        <ViewCode id={id} label={label} />
      </figcaption>
      <div
        className={cn(
          "min-h-40 flex-1 overflow-x-auto bg-background p-6",
          // Origin's own preview styles: 1 centres the example, 2 centres its text,
          // otherwise it is a plain block that fills the cell.
          layout.style === 1 && "flex items-center justify-center",
          layout.style === 2 && "text-center",
        )}
      >
        <BlueprintLoader id={id} />
      </div>
    </figure>
  );
}
