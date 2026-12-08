import type { ReactNode } from "react";

import type { TocItem } from "./docs.types";
import { TableOfContents } from "./table-of-contents";

interface DocsPageProps {
  title: string;
  description?: string;
  /** Sections listed in the right-hand table of contents. */
  toc?: readonly TocItem[];
  children: ReactNode;
}

/** Docs page frame: article in the middle, sticky table of contents on the right (xl+). */
export function DocsPage({ title, description, toc = [], children }: DocsPageProps) {
  return (
    <main id="main-content" className="flex min-w-0 flex-1 gap-12 py-10 lg:pl-10">
      <article className="flex min-w-0 max-w-content flex-1 flex-col gap-12">
        <header className="flex flex-col gap-3">
          <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
          {description ? (
            <p className="text-lg text-muted-foreground">{description}</p>
          ) : null}
        </header>
        {children}
      </article>

      {toc.length > 0 ? (
        <aside className="sticky top-header -my-10 hidden h-below-header w-toc shrink-0 self-start overflow-y-auto py-10 xl:block">
          <TableOfContents items={toc} />
        </aside>
      ) : null}
    </main>
  );
}
