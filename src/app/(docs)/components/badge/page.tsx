import type { Metadata } from "next";

import { Badge } from "@/components";

import { ApiTable } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Badge",
  description: "A small status or count label.",
};

const SECTIONS = {
  variants: { id: "variants", title: "Variants" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

export default function BadgePage() {
  return (
    <DocsPage
      title="Badge"
      description="A small status or count label. Plain markup, so it works in Server Components."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="badge"
        code={`
import { Badge } from "@/components";

<Badge variant="success">Active</Badge>`}
      >
        <ComponentPreview>
          <Badge>New</Badge>
        </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.variants}
        description="Badges are flat on purpose: they sit inside text and table rows, so they don't carry the lit surface that buttons and cards have."
      >
        <ComponentPreview>
          <Badge>Default</Badge>
          <Badge variant="secondary">Secondary</Badge>
          <Badge variant="outline">Outline</Badge>
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Danger</Badge>
        </ComponentPreview>
        <CodeBlock
          code={`
<Badge>Default</Badge>
<Badge variant="secondary">Secondary</Badge>
<Badge variant="outline">Outline</Badge>
<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="danger">Danger</Badge>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>A badge is read as normal text. Never rely on colour alone: put the status in the words.</li>
          <li>For a live count that changes, wrap it in an element with <code>aria-live=&quot;polite&quot;</code>.</li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api}>
        <ApiTable
          rows={[
            {
              part: "Badge",
              wraps: "<span>",
              props: 'variant: "default" | "secondary" | "outline" | "success" | "warning" | "danger"',
            },
          ]}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Badge } from "@/components";

<Badge variant="success">Active</Badge>`}
        />
      </DocsSection>
    </DocsPage>
  );
}
