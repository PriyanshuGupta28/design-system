import type { Metadata } from "next";

import { ScrollArea, Separator } from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Scroll Area",
  description: "A scroll container with custom scrollbars.",
};

const SECTIONS = {
  horizontal: { id: "horizontal", title: "Horizontal" },
  both: { id: "both", title: "Both directions" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const TAGS = Array.from({ length: 40 }, (_, i) => `v1.${40 - i}.0`);
const ALBUMS = ["Dawn", "Harbour", "Lumen", "Static", "Meridian", "Tidal", "Ember", "Quartz"];
const GRID = Array.from({ length: 100 }, (_, i) => i + 1);

const API: readonly ApiRow[] = [
  {
    part: "ScrollArea",
    wraps: "ScrollArea.Root + Viewport + Content + Scrollbar + Thumb + Corner",
    props: `orientation: "vertical" | "horizontal" | "both" (default "vertical"), viewportClassName`,
  },
  {
    part: "ScrollAreaScrollbar",
    wraps: "ScrollArea.Scrollbar + ScrollArea.Thumb",
    props: "None; ScrollArea renders these for you",
  },
];

export default function ScrollAreaPage() {
  return (
    <DocsPage
      title="Scroll Area"
      description="A scroll container with custom scrollbars. Built on Base UI Scroll Area; scrolling stays native."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="scroll-area"
        code={`
        const TAGS = Array.from({ length: 40 }, (_, i) => \`v1.\${40 - i}.0\`);

        <ScrollArea className="h-72 w-48 rounded-md border bg-background">
          <div className="p-4">
            <h3 className="mb-3 text-sm font-medium">Tags</h3>
            {TAGS.map((tag) => (
              <div key={tag}>
                <div className="text-sm">{tag}</div>
                <Separator className="my-2" />
              </div>
            ))}
          </div>
        </ScrollArea>`}
      >
                <ComponentPreview>
                  <ScrollArea className="h-72 w-48 rounded-md border bg-background">
                    <div className="p-4">
                      <h3 className="mb-3 text-sm font-medium">Tags</h3>
                      {TAGS.map((tag) => (
                        <div key={tag}>
                          <div className="text-sm">{tag}</div>
                          <Separator className="my-2" />
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.horizontal}>
        <ComponentPreview className="block">
          <ScrollArea orientation="horizontal" className="mx-auto max-w-md rounded-md border bg-background">
            <div className="flex w-max gap-4 p-4">
              {ALBUMS.map((album) => (
                <figure key={album} className="flex flex-col gap-2">
                  <div className="flex size-32 items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">
                    {album}
                  </div>
                  <figcaption className="text-xs text-muted-foreground">{album}</figcaption>
                </figure>
              ))}
            </div>
          </ScrollArea>
        </ComponentPreview>
        <CodeBlock
          code={`
const ALBUMS = ["Dawn", "Harbour", "Lumen", "Static", "Meridian", "Tidal", "Ember", "Quartz"];

<ScrollArea orientation="horizontal" className="mx-auto max-w-md rounded-md border bg-background">
  <div className="flex w-max gap-4 p-4">
    {ALBUMS.map((album) => (
      <figure key={album} className="flex flex-col gap-2">
        <div className="flex size-32 items-center justify-center rounded-md bg-muted text-sm text-muted-foreground">
          {album}
        </div>
        <figcaption className="text-xs text-muted-foreground">{album}</figcaption>
      </figure>
    ))}
  </div>
</ScrollArea>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.both}>
        <ComponentPreview>
          <ScrollArea orientation="both" className="size-72 rounded-md border bg-background">
            <ul className="grid w-max grid-cols-10 gap-3 p-4">
              {GRID.map((n) => (
                <li
                  key={n}
                  className="flex size-20 items-center justify-center rounded-md bg-muted text-sm font-medium text-muted-foreground"
                >
                  {n}
                </li>
              ))}
            </ul>
          </ScrollArea>
        </ComponentPreview>
        <CodeBlock
          code={`
const GRID = Array.from({ length: 100 }, (_, i) => i + 1);

<ScrollArea orientation="both" className="size-72 rounded-md border bg-background">
  <ul className="grid w-max grid-cols-10 gap-3 p-4">
    {GRID.map((n) => (
      <li
        key={n}
        className="flex size-20 items-center justify-center rounded-md bg-muted text-sm font-medium text-muted-foreground"
      >
        {n}
      </li>
    ))}
  </ul>
</ScrollArea>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>Scrolling is native: wheel, touch, keyboard and assistive tech all work as usual.</li>
          <li>The viewport is focusable and shows a focus ring, so keyboard users can scroll with the arrow keys.</li>
          <li>
            If the region holds meaningful content, give the <code>ScrollArea</code> an{" "}
            <code>aria-label</code> or a heading inside it.
          </li>
          <li>The custom scrollbars are decorative; they fade in on hover and while scrolling.</li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="Every Base UI Root prop passes through to ScrollArea, plus the props below."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/scroll-area"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Scroll Area
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection
        section={SECTIONS.usage}
        description="Give the scroll area a fixed height (or max-height); the content scrolls inside it."
      >
        <CodeBlock
          code={`
import { ScrollArea } from "@/components";

<ScrollArea className="h-72 rounded-md border">
  {longContent}
</ScrollArea>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
