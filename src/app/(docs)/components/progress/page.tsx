import type { Metadata } from "next";

import { Progress, ProgressLabel, ProgressValue } from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { ComponentPreview } from "../../../_components/docs/component-preview";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { ProgressLiveExample } from "./_examples/progress-live";

export const metadata: Metadata = {
  title: "Progress",
  description: "Shows how far a task has got.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  values: { id: "values", title: "Values" },
  indeterminate: { id: "indeterminate", title: "Indeterminate" },
  live: { id: "live", title: "Live update" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  {
    part: "Progress",
    wraps: "Progress.Root + Progress.Track + Progress.Indicator",
    props: "trackClassName, indicatorClassName (extra classes for the built-in track and fill)",
  },
  { part: "ProgressLabel", wraps: "Progress.Label", props: "None" },
  { part: "ProgressValue", wraps: "Progress.Value", props: "None" },
];

export default function ProgressPage() {
  return (
    <DocsPage
      title="Progress"
      description="Shows how far a task has got, like an upload or an export. Built on Base UI Progress. For a static level, use Meter."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="progress"
        code={`
        <Progress value={40} className="mx-auto max-w-sm">
          <ProgressLabel>Exporting data</ProgressLabel>
          <ProgressValue />
        </Progress>`}
      >
                <ComponentPreview className="flex-col items-stretch">
                  <Progress value={40} className="mx-auto max-w-sm">
                    <ProgressLabel>Exporting data</ProgressLabel>
                    <ProgressValue />
                  </Progress>
                </ComponentPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="Progress renders its own track and indicator. Label and value are optional children."
      >
        <CodeBlock
          code={`
<Progress>
  <ProgressLabel />
  <ProgressValue />
</Progress>`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.values}>
        <ComponentPreview className="flex-col items-stretch gap-6">
          <Progress value={0} className="mx-auto max-w-sm">
            <ProgressLabel>Queued</ProgressLabel>
            <ProgressValue />
          </Progress>
          <Progress value={65} className="mx-auto max-w-sm">
            <ProgressLabel>Processing</ProgressLabel>
            <ProgressValue />
          </Progress>
          <Progress value={100} className="mx-auto max-w-sm">
            <ProgressLabel>Done</ProgressLabel>
            <ProgressValue />
          </Progress>
        </ComponentPreview>
        <CodeBlock
          code={`
<Progress value={0} className="mx-auto max-w-sm">
  <ProgressLabel>Queued</ProgressLabel>
  <ProgressValue />
</Progress>
<Progress value={65} className="mx-auto max-w-sm">
  <ProgressLabel>Processing</ProgressLabel>
  <ProgressValue />
</Progress>
<Progress value={100} className="mx-auto max-w-sm">
  <ProgressLabel>Done</ProgressLabel>
  <ProgressValue />
</Progress>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.indeterminate}
        description="Pass value={null} when you can't tell how long the task will take. The bar fills and pulses."
      >
        <ComponentPreview className="flex-col items-stretch">
          <Progress value={null} className="mx-auto max-w-sm">
            <ProgressLabel>Connecting…</ProgressLabel>
          </Progress>
        </ComponentPreview>
        <CodeBlock
          code={`
<Progress value={null} className="mx-auto max-w-sm">
  <ProgressLabel>Connecting…</ProgressLabel>
</Progress>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.live}
        description="Update value as the task advances; the fill animates between values."
      >
        <ComponentPreview className="flex-col items-stretch">
          <ProgressLiveExample />
        </ComponentPreview>
        <CodeBlock
          code={`
"use client";

import { useEffect, useState } from "react";

import { Button, Progress, ProgressLabel, ProgressValue } from "@/components";

export function ProgressLiveExample() {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const running = started && value < 100;

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setValue((current) => Math.min(current + 10, 100));
    }, 400);
    return () => clearInterval(id);
  }, [running]);

  function start() {
    setValue(0);
    setStarted(true);
  }

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-start gap-4">
      <Progress value={value}>
        <ProgressLabel>{value === 100 ? "Upload complete" : "Uploading"}</ProgressLabel>
        <ProgressValue />
      </Progress>
      <Button size="sm" variant="outline" onClick={start} disabled={running}>
        {value === 100 ? "Upload again" : "Start upload"}
      </Button>
    </div>
  );
}`}
        />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Renders <code>role=&quot;progressbar&quot;</code> with <code>aria-valuenow</code>,{" "}
            <code>aria-valuemin</code> and <code>aria-valuemax</code>. Indeterminate progress omits{" "}
            <code>aria-valuenow</code>.
          </li>
          <li>
            <code>ProgressLabel</code> names the bar. Without one, pass <code>aria-label</code> to{" "}
            <code>Progress</code>.
          </li>
          <li>The fill animation uses the motion tokens, so it stops when the user prefers reduced motion.</li>
        </ul>
      </DocsSection>

      <DocsSection
        section={SECTIONS.api}
        description="Every Base UI Root prop (value, min, max, format, locale…) passes through to Progress."
      >
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          Full prop list:{" "}
          <a
            href="https://base-ui.com/react/components/progress"
            className="underline underline-offset-4 hover:text-foreground"
          >
            Base UI Progress
          </a>
          .
        </p>
      </DocsSection>

      <DocsSection section={SECTIONS.usage}>
        <CodeBlock
          code={`
import { Progress, ProgressLabel, ProgressValue } from "@/components";

<Progress value={progress}>
  <ProgressLabel>Uploading</ProgressLabel>
  <ProgressValue />
</Progress>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
