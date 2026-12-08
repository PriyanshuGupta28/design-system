import type { Metadata } from "next";

import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Pagination",
  description: "Links to move between pages of results.",
};

const SECTIONS = {
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

export default function PaginationDocPage() {
  return (
    <DocsPage
      title="Pagination"
      description="Links to move between pages of results. Plain markup, so it works in Server Components."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="pagination"
        code={`
<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="?page=1" /></PaginationItem>
    <PaginationItem><PaginationLink href="?page=2" isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="?page=3" /></PaginationItem>
  </PaginationContent>
</Pagination>`}
      >
        <ComponentPreview className="bg-background">
          <Pagination>
            <PaginationContent>
              <PaginationItem>
                <PaginationPrevious href="#preview" />
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#preview">1</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#preview" isActive>
                  2
                </PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationLink href="#preview">3</PaginationLink>
              </PaginationItem>
              <PaginationItem>
                <PaginationEllipsis />
              </PaginationItem>
              <PaginationItem>
                <PaginationNext href="#preview" />
              </PaginationItem>
            </PaginationContent>
          </Pagination>
        </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>A <code>&lt;nav aria-label=&quot;Pagination&quot;&gt;</code> around a list of real links, so Cmd-click and &quot;open in new tab&quot; keep working.</li>
          <li>The current page has <code>aria-current=&quot;page&quot;</code>. Previous and Next have descriptive labels.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}>
        <ApiTable
          rows={[
            { part: "Pagination", wraps: "<nav>", props: "None" },
            { part: "PaginationContent / PaginationItem", wraps: "<ul> / <li>", props: "None" },
            { part: "PaginationLink", wraps: "<a>", props: "isActive: marks the current page" },
            { part: "PaginationPrevious / PaginationNext", wraps: "<a>", props: "Same as PaginationLink; label defaults to Previous / Next" },
            { part: "PaginationEllipsis", wraps: "<span>", props: "None" },
          ]}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
<Pagination>
  <PaginationContent>
    <PaginationItem><PaginationPrevious href="?page=1" /></PaginationItem>
    <PaginationItem><PaginationLink href="?page=2" isActive>2</PaginationLink></PaginationItem>
    <PaginationItem><PaginationNext href="?page=3" /></PaginationItem>
  </PaginationContent>
</Pagination>`}
        />
      </DocsSection>
    </DocsPage>
  );
}
