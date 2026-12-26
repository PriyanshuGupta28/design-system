import type { TocItem } from "../../../_components/docs/docs.types";
import { CodeBlock } from "../../../_components/docs/code-block";
import { DocsPage } from "../../../_components/docs/docs-page";
import { DocsSection } from "../../../_components/docs/docs-section";
import { CopyWord } from "../../../_components/foundations/copy-word";
import { PaletteGrid } from "../../../_components/foundations/palette-grid";
import { BASE_KEYWORDS, ogImagePath, pageMetadata } from "../../../_config/seo";
import { colourFamilies } from "../../../_lib/tailwind-theme";

export const metadata = pageMetadata({
  title: "Tailwind CSS Colors: every shade as class, hex and OKLCH",
  description:
    "The full Tailwind CSS v4 color palette on one page. Click a shade to copy its class, hex, OKLCH or CSS variable, and use it in Vane with no setup.",
  path: "/docs/colors",
  keywords: ["tailwind colors", "tailwind css color palette", "tailwind colors hex", "tailwind oklch colors", ...BASE_KEYWORDS],
  image: ogImagePath("docs", "colors"),
});

const SECTIONS = {
  palette: { id: "palette", title: "Palette" },
  roles: { id: "roles", title: "Roles" },
  use: { id: "use", title: "Using them" },
} as const satisfies Record<string, TocItem>;

/** The roles most pages need, and what each is for. All of them are in `tokens/colors.css`. */
const ROLES = [
  { role: "background", use: "The page" },
  { role: "foreground", use: "Main text" },
  { role: "surface", use: "Cards and panels" },
  { role: "muted", use: "Quiet fills, hovered rows" },
  { role: "muted-foreground", use: "Secondary text" },
  { role: "border", use: "Lines and dividers" },
  { role: "primary", use: "Checked and filled controls" },
  { role: "secondary", use: "Secondary buttons" },
  { role: "danger", use: "Errors and deleting" },
  { role: "success", use: "Done, saved" },
  { role: "warning", use: "Needs attention" },
] as const;

const prefixOf = (role: string) => (role.endsWith("foreground") ? "text" : role === "border" ? "border" : "bg");

export default function ColorsPage() {
  const families = colourFamilies();

  return (
    <DocsPage
      title="Colours"
      description={`All ${families.length} Tailwind CSS colours, ready to use. Click a shade to copy it.`}
      toc={Object.values(SECTIONS)}
    >
      <DocsSection section={SECTIONS.palette} description="Choose what a click copies: the class, the hex, the OKLCH value or the CSS variable.">
        <PaletteGrid families={families} />
      </DocsSection>

      <DocsSection
        section={SECTIONS.roles}
        description="Vane's components use these. A role changes with light, dark and the theme you pick, so reach for one before a fixed shade."
      >
        <ul className="grid border-t sm:grid-cols-2 sm:gap-x-8">
          {ROLES.map(({ role, use }) => (
            <li key={role} className="flex items-center gap-4 border-b py-3">
              <span aria-hidden="true" className="size-10 shrink-0 rounded-md border" style={{ backgroundColor: `var(--ds-color-${role})` }} />
              <span className="flex flex-col gap-0.5">
                <CopyWord text={`${prefixOf(role)}-${role}`} />
                <span className="text-sm text-muted-foreground">{use}</span>
              </span>
            </li>
          ))}
        </ul>
      </DocsSection>

      <DocsSection section={SECTIONS.use}>
        <p className="text-muted-foreground">
          A shade works with every colour class: <code>bg-</code>, <code>text-</code>, <code>border-</code>, <code>ring-</code>, <code>fill-</code> and the
          rest. Add a slash for opacity.
        </p>
        <CodeBlock code={`<span className="bg-teal-100 text-teal-800">New</span>\n<div className="border border-sky-500/40 bg-sky-500/10" />`} />
        <p className="text-muted-foreground">
          To make a shade your brand colour, point Vane&apos;s roles at it. Buttons, checkboxes, sliders and the rest follow. Put this in both theme blocks of{" "}
          <code>src/styles/tokens/colors.css</code>.
        </p>
        <CodeBlock
          language="css"
          code={`--ds-color-ink: var(--color-teal-700);\n--ds-color-ink-edge: var(--color-teal-800);\n--ds-color-primary: var(--color-teal-700);\n--ds-color-primary-hover: var(--color-teal-800);\n--ds-color-ring: var(--color-teal-700);`}
        />
      </DocsSection>
    </DocsPage>
  );
}
