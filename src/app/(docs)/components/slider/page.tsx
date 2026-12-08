import type { Metadata } from "next";

import { Field, FieldDescription, Slider, SliderLabel, SliderValue } from "@/components";

import { ApiTable, type ApiRow } from "../../../_components/docs/api-table";
import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { ComponentShowcase } from "../../../_components/docs/component-showcase";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { FormPreview } from "../../../_components/docs/form-preview";

import { SliderControlledExample } from "./_examples/slider-controlled";
import { SliderRangeExample } from "./_examples/slider-range";

export const metadata: Metadata = {
  title: "Slider",
  description: "Picks a value or a range by dragging.",
};

const SECTIONS = {
  anatomy: { id: "anatomy", title: "Anatomy" },
  range: { id: "range", title: "Range" },
  steps: { id: "steps", title: "Steps and bounds" },
  vertical: { id: "vertical", title: "Vertical" },
  disabled: { id: "disabled", title: "Disabled" },
  controlled: { id: "controlled", title: "Controlled" },
  accessibility: { id: "accessibility", title: "Accessibility" },
  api: { id: "api", title: "API" },
  usage: { id: "usage", title: "Usage" },
} as const satisfies Record<string, TocItem>;

const API: readonly ApiRow[] = [
  {
    part: "Slider",
    wraps: "Slider.Root + Control + Track + Indicator + Thumb (one per value)",
    props: "getAriaLabel(index) and getAriaValueText(formatted, value, index), forwarded to every thumb. Children render above the track.",
  },
  { part: "SliderLabel", wraps: "Slider.Label", props: "None." },
  { part: "SliderValue", wraps: "Slider.Value", props: "None. Pass a function child to format the values." },
];

export default function SliderPage() {
  return (
    <DocsPage
      title="Slider"
      description="Picks a value or a range by dragging. Built on Base UI Slider."
      toc={Object.values(SECTIONS)}
    >
      <ComponentShowcase
        slug="slider"
        code={`
        <Field name="volume">
          <Slider defaultValue={40}>
            <div className="flex items-center justify-between">
              <SliderLabel>Volume</SliderLabel>
              <SliderValue />
            </div>
          </Slider>
          <FieldDescription>Applies to all speakers.</FieldDescription>
        </Field>`}
      >
                <FormPreview>
                  <Field name="volume">
                    <Slider defaultValue={40}>
                      <div className="flex items-center justify-between">
                        <SliderLabel>Volume</SliderLabel>
                        <SliderValue />
                      </div>
                    </Slider>
                    <FieldDescription>Applies to all speakers.</FieldDescription>
                  </Field>
                </FormPreview>
      
      </ComponentShowcase>



      <DocsSection
        section={SECTIONS.anatomy}
        description="Only the label and value are separate parts; the track and thumbs are composed inside Slider."
      >
        <CodeBlock
          code={`
<Slider>
  <SliderLabel />
  <SliderValue />
  {/* rendered by Slider: Control > Track > Indicator + Thumb × values */}
</Slider>`}
        />
      </DocsSection>

      <DocsSection
        section={SECTIONS.range}
        description="Pass an array to get two thumbs. Name each thumb with getAriaLabel, which is a function, so this example is a client component."
      >
        <FormPreview>
          <SliderRangeExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import { Field, FieldDescription, Slider, SliderLabel, SliderValue } from "@/components";

export function SliderRangeExample() {
  return (
    <Field>
      <Slider
        defaultValue={[20, 80]}
        max={200}
        step={5}
        minStepsBetweenValues={2}
        format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }}
        getAriaLabel={(index) => (index === 0 ? "Minimum price" : "Maximum price")}
      >
        <div className="flex items-center justify-between">
          <SliderLabel>Price</SliderLabel>
          <SliderValue>{(formatted) => formatted.join(" – ")}</SliderValue>
        </div>
      </Slider>
      <FieldDescription>Thumbs stay at least 10 apart.</FieldDescription>
    </Field>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.steps} description="min, max and step set the scale; format controls how SliderValue prints it.">
        <FormPreview>
          <Field>
            <Slider defaultValue={0.5} min={0} max={1} step={0.1} format={{ style: "percent" }}>
              <div className="flex items-center justify-between">
                <SliderLabel>Opacity</SliderLabel>
                <SliderValue />
              </div>
            </Slider>
          </Field>
        </FormPreview>
        <CodeBlock code={`
<Field>
  <Slider defaultValue={0.5} min={0} max={1} step={0.1} format={{ style: "percent" }}>
    <div className="flex items-center justify-between">
      <SliderLabel>Opacity</SliderLabel>
      <SliderValue />
    </div>
  </Slider>
</Field>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.vertical}>
        <FormPreview>
          <div className="h-48">
            <Slider defaultValue={60} orientation="vertical" className="items-center">
              <SliderLabel>Bass</SliderLabel>
            </Slider>
          </div>
        </FormPreview>
        <CodeBlock code={`
<div className="h-48">
  <Slider defaultValue={60} orientation="vertical" className="items-center">
    <SliderLabel>Bass</SliderLabel>
  </Slider>
</div>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.disabled}>
        <FormPreview>
          <Field disabled>
            <Slider defaultValue={30} disabled>
              <SliderLabel>Treble</SliderLabel>
            </Slider>
          </Field>
        </FormPreview>
        <CodeBlock code={`
<Field disabled>
  <Slider defaultValue={30} disabled>
    <SliderLabel>Treble</SliderLabel>
  </Slider>
</Field>`} />
      </DocsSection>

      <DocsSection section={SECTIONS.controlled} description="Pass value and onValueChange to own the state.">
        <FormPreview>
          <SliderControlledExample />
        </FormPreview>
        <CodeBlock code={`
"use client";

import { useState } from "react";

import { Button, Field, FieldDescription, Slider, SliderLabel, SliderValue } from "@/components";

export function SliderControlledExample() {
  const [volume, setVolume] = useState(40);

  return (
    <Field>
      <Slider value={volume} onValueChange={setVolume}>
        <div className="flex items-center justify-between">
          <SliderLabel>Volume</SliderLabel>
          <SliderValue />
        </div>
      </Slider>
      <FieldDescription>Current value: {volume}</FieldDescription>
      <Button variant="outline" size="sm" className="self-start" onClick={() => setVolume(40)}>
        Reset
      </Button>
    </Field>
  );
}`} />
      </DocsSection>

      <DocsSection section={SECTIONS.accessibility}>
        <ul className="flex list-disc flex-col gap-2 pl-5 text-muted-foreground">
          <li>
            Each thumb contains a native <code>&lt;input type=&quot;range&quot;&gt;</code>: Arrow
            keys step, Page Up/Down and Shift + Arrow take large steps, Home/End jump to the
            bounds.
          </li>
          <li>The focus ring is drawn on the thumb when its input has keyboard focus.</li>
          <li>
            Name the slider with <code>SliderLabel</code>. For range sliders, also name each thumb
            with <code>getAriaLabel</code> (&quot;Minimum price&quot;, &quot;Maximum price&quot;).
          </li>
          <li>
            Use <code>getAriaValueText</code> when the number alone isn&apos;t meaningful, e.g.
            &quot;20 degrees&quot;.
          </li>
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.api} description="All other props pass through to Slider.Root.">
        <ApiTable rows={API} />
        <p className="text-sm text-muted-foreground">
          See the{" "}
          <a
            href="https://base-ui.com/react/components/slider"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Base UI Slider docs
          </a>{" "}
          for every prop, data attribute and CSS variable.
        </p>
      </DocsSection>

      <DocsSection
        section={SECTIONS.usage}
        description="Slider renders the control, track, indicator and thumbs for you. A number gives one thumb; an array gives one thumb per value."
      >
        <CodeBlock
          code={`
import { Slider, SliderLabel, SliderValue } from "@/components";

<Slider defaultValue={50}>
  <SliderLabel>Brightness</SliderLabel>
  <SliderValue />
</Slider>`}
        />
      </DocsSection>
    </DocsPage>
  );
}

/** Our parts, the Base UI part each wraps, and the props we add on top. */
