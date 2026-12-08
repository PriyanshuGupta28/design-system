import type { Metadata } from "next";
import { BLUEPRINT_CATEGORIES, BLUEPRINT_COUNT } from "@/blueprints/registry";

import { ComponentCard } from "../../_components/library/component-card";

export const metadata: Metadata = {
  title: "Blueprints",
  description: "Ready-made blueprints built with this design system.",
};

export default function BlueprintsPage() {
  return (
    <main id="main-content" className="flex flex-col gap-10">
      <header className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">Blueprints</h1>
        <p className="text-lg text-muted-foreground">
          {BLUEPRINT_COUNT} ready-made blueprints built with this design system&apos;s
          buttons, fields, menus and tokens. Open any blueprint to copy its code and install command.
        </p>
      </header>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {BLUEPRINT_CATEGORIES.map((category) => (
          <ComponentCard
            key={category.slug}
            title={category.title}
            href={`/blueprints/${category.slug}`}
            description={`${category.ids.length} ${category.ids.length === 1 ? "blueprint" : "blueprints"}`}
          />
        ))}
      </ul>
    </main>
  );
}
