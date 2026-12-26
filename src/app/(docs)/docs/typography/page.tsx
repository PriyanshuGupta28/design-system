import { CodeBlock } from "../../../_components/docs/code-block";
import type { TocItem } from "../../../_components/docs/docs.types";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { type Specimen, SpecimenInput, Specimens, SpecimenWords } from "../../../_components/foundations/specimens";
import { BASE_KEYWORDS, ogImagePath, pageMetadata } from "../../../_config/seo";
import { typeValue } from "../../../_lib/tailwind-theme";

export const metadata = pageMetadata({
  title: "Tailwind CSS Typography: sizes, weights and text styles",
  description:
    "Tailwind CSS v4 type classes on one page: font size, weight, letter spacing, line height and more, with ready-made heading and body styles. Click to copy.",
  path: "/docs/typography",
  keywords: ["tailwind typography", "tailwind font size", "tailwind font weight", "tailwind line height", ...BASE_KEYWORDS],
  image: ogImagePath("docs", "typography"),
});

const SECTIONS = {
  styles: { id: "styles", title: "Text styles" },
  family: { id: "family", title: "Font family" },
  size: { id: "size", title: "Font size" },
  weight: { id: "weight", title: "Font weight" },
  tracking: { id: "tracking", title: "Letter spacing" },
  leading: { id: "leading", title: "Line height" },
  decoration: { id: "decoration", title: "Style and decoration" },
  numbers: { id: "numbers", title: "Numbers" },
  wrapping: { id: "wrapping", title: "Alignment and wrapping" },
  fonts: { id: "fonts", title: "Changing the font" },
} as const satisfies Record<string, TocItem>;

const PARAGRAPH =
  "A design system is a set of decisions made once. Every screen after that starts from the same sizes, the same spacing and the same colours, so people spend their time on the thing they are building and not on the space around it.";

/** Whole class strings: Tailwind only builds the classes it can read in the source. */
const withValues = (classes: readonly string[], sample?: string): Specimen[] => classes.map((name) => ({ classes: name, value: typeValue(name), sample }));

const STYLES: readonly Specimen[] = [
  { name: "Display", classes: "text-5xl leading-none font-semibold tracking-tighter md:text-7xl" },
  { name: "Title", classes: "text-3xl font-semibold tracking-tight md:text-4xl" },
  { name: "Heading", classes: "text-xl font-semibold tracking-tight" },
  { name: "Lead", classes: "text-lg text-pretty text-muted-foreground" },
  { name: "Body", classes: "text-base text-pretty" },
  { name: "Small", classes: "text-sm text-muted-foreground" },
  { name: "Label", classes: "font-mono text-xs tracking-wide text-muted-foreground uppercase" },
];

const FAMILIES: readonly Specimen[] = [
  { classes: "font-sans", value: "Geist" },
  { classes: "font-mono", value: "Geist Mono" },
  { classes: "font-serif", value: "Your system's serif" },
];

const SIZES = withValues([
  "text-xs",
  "text-sm",
  "text-base",
  "text-lg",
  "text-xl",
  "text-2xl",
  "text-3xl",
  "text-4xl",
  "text-5xl",
  "text-6xl",
  "text-7xl",
  "text-8xl",
  "text-9xl",
]);

const WEIGHTS = withValues([
  "font-thin",
  "font-extralight",
  "font-light",
  "font-normal",
  "font-medium",
  "font-semibold",
  "font-bold",
  "font-extrabold",
  "font-black",
]);

const TRACKING = withValues(["tracking-tighter", "tracking-tight", "tracking-normal", "tracking-wide", "tracking-wider", "tracking-widest"]);
const LEADING = withValues(["leading-tight", "leading-snug", "leading-normal", "leading-relaxed", "leading-loose"], PARAGRAPH);

const DECORATION: readonly Specimen[] = [
  { classes: "italic" },
  { classes: "underline" },
  { classes: "underline underline-offset-4", value: "also 1, 2, 8" },
  { classes: "underline decoration-2 underline-offset-4", value: "also 1, 4, 8" },
  { classes: "underline decoration-dotted underline-offset-4", value: "also dashed, double" },
  { classes: "underline decoration-wavy underline-offset-4" },
  { classes: "line-through" },
  { classes: "uppercase" },
  { classes: "lowercase" },
  { classes: "capitalize" },
];

const NUMBERS: readonly Specimen[] = [
  { classes: "tabular-nums", value: "Digits line up in columns", sample: "1,111.11 / 8,808.80" },
  { classes: "proportional-nums", value: "Digits take their own width", sample: "1,111.11 / 8,808.80" },
];

const WRAPPING: readonly Specimen[] = [
  { classes: "text-left", sample: PARAGRAPH },
  { classes: "text-center", sample: PARAGRAPH },
  { classes: "text-right", sample: PARAGRAPH },
  { classes: "text-justify", sample: PARAGRAPH },
  { classes: "text-balance", value: "Even lines, for headings", sample: PARAGRAPH },
  { classes: "text-pretty", value: "No lonely last word", sample: PARAGRAPH },
  { classes: "truncate", value: "One line, then …", sample: PARAGRAPH },
  { classes: "line-clamp-2", value: "Two lines, then …", sample: PARAGRAPH },
];

export default function TypographyPage() {
  return (
    <DocsPage
      title="Typography"
      description="Tailwind CSS type classes in one place, and the text styles this site is set in. Click a class to copy it."
      toc={Object.values(SECTIONS)}
    >
      <SpecimenWords>
        <SpecimenInput />

        <DocsSection section={SECTIONS.styles} description="Ready-made sets of classes for the text most pages need. Start here.">
          <Specimens items={STYLES} />
        </DocsSection>
        <DocsSection section={SECTIONS.family}>
          <Specimens items={FAMILIES} sampleClassName="text-2xl" />
        </DocsSection>
        <DocsSection section={SECTIONS.size} description="Each size sets its own line height: size / line height.">
          <Specimens items={SIZES} sampleClassName="whitespace-nowrap" />
        </DocsSection>
        <DocsSection section={SECTIONS.weight}>
          <Specimens items={WEIGHTS} sampleClassName="text-2xl" />
        </DocsSection>
        <DocsSection section={SECTIONS.tracking}>
          <Specimens items={TRACKING} sampleClassName="text-2xl" />
        </DocsSection>
        <DocsSection section={SECTIONS.leading}>
          <Specimens items={LEADING} />
        </DocsSection>
        <DocsSection section={SECTIONS.decoration}>
          <Specimens items={DECORATION} sampleClassName="text-xl" />
        </DocsSection>
        <DocsSection section={SECTIONS.numbers}>
          <Specimens items={NUMBERS} sampleClassName="text-2xl" />
        </DocsSection>
        <DocsSection section={SECTIONS.wrapping}>
          <Specimens items={WRAPPING} />
        </DocsSection>
      </SpecimenWords>

      <DocsSection section={SECTIONS.fonts} description="Both families are tokens. Load your font, then name it first here and every component uses it.">
        <CodeBlock language="css" code={`/* src/styles/tokens/typography.css */\n--ds-font-sans: "Your Font", ui-sans-serif, system-ui, sans-serif;`} />
      </DocsSection>
    </DocsPage>
  );
}
