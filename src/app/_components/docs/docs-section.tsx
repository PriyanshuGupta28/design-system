import type { ReactNode } from "react";

import type { TocItem } from "./docs.types";

interface DocsSectionProps {
  /** The same object passed to the page's `toc`, so ids can never drift. */
  section: TocItem;
  description?: string;
  children: ReactNode;
}

/** A titled page section; its heading id is the scroll-spy target. */
export function DocsSection({ section, description, children }: DocsSectionProps) {
  const headingId = section.id;

  return (
    <section aria-labelledby={headingId} className="flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <h2 id={headingId} className="text-xl font-semibold tracking-tight">
          {section.title}
        </h2>
        {description ? (
          <p className="text-muted-foreground">{description}</p>
        ) : null}
      </div>
      {children}
    </section>
  );
}
