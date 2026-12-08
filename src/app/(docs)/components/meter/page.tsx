import type { Metadata } from "next";

import { Meter, MeterLabel, MeterValue } from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";

export const metadata: Metadata = {
  title: "Meter",
  description: "Shows a value within a known range.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  values: { id: "values", title: "Values" },
  colour: { id: "colour", title: "Colour" },
  range: { id: "range", title: "Custom range" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  {
    part: "Meter",
    wraps: "Meter.Root + Meter.Track + Meter.Indicator",
    props: "trackClassName, indicatorClassName (extra classes for the built-in track and fill)",
  },
  { part: "MeterLabel", wraps: "Meter.Label", props: "None" },
  { part: "MeterValue", wraps: "Meter.Value", props: "None" },
];

export default function MeterPage() {
  return (
    <DocsPage
      title="Meter"
      description="Shows a value within a known range, like disk usage or battery level. Built on Base UI Meter. For task progress, use Progress."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="meter"
        code={`
        <Meter value={24} className="mx-auto max-w-sm">
          <MeterLabel>Storage used</MeterLabel>
          <MeterValue />
        </Meter>`}
      >
                <ComponentPreview className="flex-col items-stretch">
                  <Meter value={24} className="mx-auto max-w-sm">
                    <MeterLabel>Storage used</MeterLabel>
                    <MeterValue />
                  </Meter>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="Meter renders its own track and indicator. Label and value are optional children."
      >
        <CodeBlock
          code={`
<Meter>
  <MeterLabel />
  <MeterValue />
</Meter>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.values}>
        <ComponentPreview className="flex-col items-stretch gap-6">
          <Meter value={10} className="mx-auto max-w-sm">
            <MeterLabel>CPU</MeterLabel>
            <MeterValue />
          </Meter>
          <Meter value={55} className="mx-auto max-w-sm">
            <MeterLabel>Memory</MeterLabel>
            <MeterValue />
          </Meter>
          <Meter value={90} className="mx-auto max-w-sm">
            <MeterLabel>Disk</MeterLabel>
            <MeterValue />
          </Meter>
        </ComponentPreview>
        <CodeBlock
          code={`
<Meter value={10} className="mx-auto max-w-sm">
  <MeterLabel>CPU</MeterLabel>
  <MeterValue />
</Meter>
<Meter value={55} className="mx-auto max-w-sm">
  <MeterLabel>Memory</MeterLabel>
  <MeterValue />
</Meter>
<Meter value={90} className="mx-auto max-w-sm">
  <MeterLabel>Disk</MeterLabel>
  <MeterValue />
</Meter>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.colour}
        description="Recolour the fill with indicatorClassName, e.g. to flag a level that needs attention. Don't rely on colour alone: keep the value visible."
      >
        <ComponentPreview className="flex-col items-stretch gap-6">
          <Meter value={35} indicatorClassName="bg-success" className="mx-auto max-w-sm">
            <MeterLabel>Battery</MeterLabel>
            <MeterValue />
          </Meter>
          <Meter value={75} indicatorClassName="bg-warning" className="mx-auto max-w-sm">
            <MeterLabel>Quota</MeterLabel>
            <MeterValue />
          </Meter>
          <Meter value={96} indicatorClassName="bg-danger" className="mx-auto max-w-sm">
            <MeterLabel>Disk</MeterLabel>
            <MeterValue />
          </Meter>
        </ComponentPreview>
        <CodeBlock
          code={`
<Meter value={35} indicatorClassName="bg-success" className="mx-auto max-w-sm">
  <MeterLabel>Battery</MeterLabel>
  <MeterValue />
</Meter>
<Meter value={75} indicatorClassName="bg-warning" className="mx-auto max-w-sm">
  <MeterLabel>Quota</MeterLabel>
  <MeterValue />
</Meter>
<Meter value={96} indicatorClassName="bg-danger" className="mx-auto max-w-sm">
  <MeterLabel>Disk</MeterLabel>
  <MeterValue />
</Meter>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.range}
        description="Set min and max for a range other than 0 to 100. MeterValue still shows a percentage."
      >
        <ComponentPreview className="flex-col items-stretch">
          <Meter value={3} min={0} max={8} className="mx-auto max-w-sm">
            <MeterLabel>Seats used (3 of 8)</MeterLabel>
            <MeterValue />
          </Meter>
        </ComponentPreview>
        <CodeBlock
          code={`
<Meter value={3} min={0} max={8} className="mx-auto max-w-sm">
  <MeterLabel>Seats used (3 of 8)</MeterLabel>
  <MeterValue />
</Meter>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Renders <code>role=&quot;meter&quot;</code> with <code>aria-valuenow</code>,{" "}
            <code>aria-valuemin</code> and <code>aria-valuemax</code>.
          </li>
          <li>
            <code>MeterLabel</code> names the meter. Without one, pass <code>aria-label</code> to{" "}
            <code>Meter</code>.
          </li>
          <li>
            A meter has no indeterminate state; use <code>Progress</code> for work of unknown length.
          </li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="Every Base UI Root prop (value, min, max, format, locale…) passes through to Meter."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/meter"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Meter
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Meter, MeterLabel, MeterValue } from "@/components";

<Meter value={used}>
  <MeterLabel>Storage used</MeterLabel>
  <MeterValue />
</Meter>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
