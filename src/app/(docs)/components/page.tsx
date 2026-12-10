import { ComponentCard } from "../../_components/library/component-card";
import { DocsPage } from "../../_components/docs/docs-page";
import type { TocItem } from "../../_components/docs/docs.types";
import { DocsSection } from "../../_components/docs/docs-section";
import { COMPONENT_SECTIONS } from "../../_config/docs-navigation";
import { BASE_KEYWORDS, ogImagePath, pageMetadata } from "../../_config/seo";

export const metadata = pageMetadata({
  title: "React Components",
  description:
    "Every Vane component: buttons, inputs, selects, dialogs, menus, tabs, tables, sliders, toasts and more. Accessible React components on Base UI and Tailwind CSS, with TypeScript and live examples.",
  path: "/components",
  keywords: ["react components", "react ui components list", ...BASE_KEYWORDS],
  image: ogImagePath("components", "overview"),
});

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
