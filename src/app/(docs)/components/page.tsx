import type { Metadata } from "next";
import { ComponentCard } from "../../_components/library/component-card";
import { DocsPage } from "../../_components/docs/docs-page";
import type { TocItem } from "../../_components/docs/docs.types";
import { DocsSection } from "../../_components/docs/docs-section";
import { COMPONENT_SECTIONS } from "../../_config/docs-navigation";

export const metadata: Metadata = {
  title: "Components",
  description: "Every component in the design system.",
};

const slugify = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-");

const SECTIONS = COMPONENT_SECTIONS.map((section) => ({
  id: slugify(section.title),
  title: section.title,
  items: section.items,
}));

const TOC: TocItem[] = SECTIONS.map(({ id, title }) => ({ id, title }));

export default function ComponentsPage() {
  return (
    <DocsPage
      title="Components"
      description="Accessible building blocks built on Base UI and styled with design tokens."
      toc={TOC}
    >
      {SECTIONS.map((section) => (
        <DocsSection key={section.id} section={section}>
          <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {section.items.map((item) => (
              <ComponentCard key={item.href} title={item.title} href={item.href} description={item.description} />
            ))}
          </ul>
        </DocsSection>
      ))}
    </DocsPage>
  );
}
