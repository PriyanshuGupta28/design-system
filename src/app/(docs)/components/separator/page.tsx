import type { Metadata } from "next";

import { Separator } from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Separator",
  description: "Visually divides content.",
};

const SECTIONS = {
  vertical: { id: "vertical", title: "Vertical" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  {
    part: "Separator",
    wraps: "Separator",
    props: `None; orientation ("horizontal" | "vertical") also sets the shape`,
  },
];

export default function SeparatorPage() {
  return (
    <DocsPage
      title="Separator"
      description="Visually divides content. Built on Base UI Separator."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="separator"
        code={`
        <div className="mx-auto flex max-w-sm flex-col gap-3">
          <div className="flex flex-col gap-1">
            <h3 className="text-sm font-medium">Design system</h3>
            <p className="text-sm text-muted-foreground">Tokens, primitives and patterns.</p>
          </div>
          <Separator />
          <p className="text-sm text-muted-foreground">Built on Base UI and Tailwind CSS.</p>
        </div>`}
      >
                <ComponentPreview className="block">
                  <div className="mx-auto flex max-w-sm flex-col gap-3">
                    <div className="flex flex-col gap-1">
                      <h3 className="text-sm font-medium">Design system</h3>
                      <p className="text-sm text-muted-foreground">Tokens, primitives and patterns.</p>
                    </div>
                    <Separator />
                    <p className="text-sm text-muted-foreground">Built on Base UI and Tailwind CSS.</p>
                  </div>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.vertical}
        description="A vertical separator stretches to the height of its flex row."
      >
        <ComponentPreview>
          <div className="flex h-5 items-center gap-3 text-sm">
            <span>Docs</span>
            <Separator orientation="vertical" />
            <span>Blog</span>
            <Separator orientation="vertical" />
            <span>Source</span>
          </div>
        </ComponentPreview>
        <CodeBlock
          code={`
<div className="flex h-5 items-center gap-3 text-sm">
  <span>Docs</span>
  <Separator orientation="vertical" />
  <span>Blog</span>
  <Separator orientation="vertical" />
  <span>Source</span>
</div>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Renders <code>role=&quot;separator&quot;</code> with <code>aria-orientation</code>, so
            screen readers announce the break.
          </li>
          <li>
            For a purely decorative line, use a border instead; the separator role is meant for
            meaningful divisions.
          </li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api} description="Every Base UI prop passes through.">
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/separator"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Separator
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Separator } from "@/components";

<Separator />
<Separator orientation="vertical" />`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
