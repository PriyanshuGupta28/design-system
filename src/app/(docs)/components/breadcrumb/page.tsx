import type { Metadata } from "next";
import Link from "next/link";

import {
  Breadcrumb,
  BreadcrumbEllipsis,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Breadcrumb",
  description: "Shows where the user is in a hierarchy.",
};

const SECTIONS = {
  collapsed: { id: "collapsed", title: "Collapsed" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

export default function BreadcrumbPageDoc() {
  return (
    <DocsPage
      title="Breadcrumb"
      description="Shows where the user is in a hierarchy, with links back up. Plain markup, so it works in Server Components."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="breadcrumb"
        code={`
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Settings</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`}
      >
        <ComponentPreview className="bg-background">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink render={<Link href="/components" />}>Components</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Breadcrumb</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection section={SECTIONS.collapsed} description="Use BreadcrumbEllipsis for hidden middle steps. Pair it with a Menu if people need to reach them.">
        <ComponentPreview className="bg-background">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbEllipsis />
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Current</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </ComponentPreview>
        <CodeBlock code={`<BreadcrumbItem><BreadcrumbEllipsis /></BreadcrumbItem>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>A <code>&lt;nav aria-label=&quot;Breadcrumb&quot;&gt;</code> around an ordered list, so the path is announced as a list.</li>
          <li>The current page is a <code>BreadcrumbPage</code> with <code>aria-current=&quot;page&quot;</code>, not a link.</li>
          <li>Separators are hidden from assistive technology.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}>
        <ApiTable
          rows={[
            { part: "Breadcrumb", wraps: "<nav>", props: "None" },
            { part: "BreadcrumbList / BreadcrumbItem", wraps: "<ol> / <li>", props: "None" },
            { part: "BreadcrumbLink", wraps: "<a>", props: "render: swap the <a> for next/link" },
            { part: "BreadcrumbPage", wraps: "<span>", props: "None" },
            { part: "BreadcrumbSeparator / BreadcrumbEllipsis", wraps: "<li> / <span>", props: "Separator takes custom children" },
          ]}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink render={<Link href="/" />}>Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbSeparator />
    <BreadcrumbItem>
      <BreadcrumbPage>Settings</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>`}
        />
      </DocsSection>
    </DocsPage>
  );
}
