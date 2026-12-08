import { DOCS_NAV } from "../../_config/docs-navigation";
import { ComponentCard } from "../library/component-card";

/** One card per documented component, each with a line drawing of it. */
export function ComponentTiles() {
  const items = DOCS_NAV.flatMap((section) => section.items).filter((item) => item.href !== "/components");

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {items.map((item) => (
        <ComponentCard key={item.href} title={item.title} href={item.href} description={item.description} />
      ))}
    </ul>
  );
}
