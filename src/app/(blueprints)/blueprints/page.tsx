import { BLUEPRINT_CATEGORIES, BLUEPRINT_COUNT } from "@/blueprints/registry";

import { ComponentCard } from "../../_components/library/component-card";
import { JsonLd } from "../../_components/seo/json-ld";
import { BASE_KEYWORDS, ogImagePath, pageMetadata } from "../../_config/seo";
import { breadcrumbList, itemList } from "../../_lib/structured-data";

export const metadata = pageMetadata({
  title: `${BLUEPRINT_COUNT}+ React Components and Blocks: Free Tailwind CSS Examples`,
  description: `${BLUEPRINT_COUNT} free React blueprints in ${BLUEPRINT_CATEGORIES.length} categories: buttons, inputs, selects, calendars, image croppers, dialogs, tables, steppers and more. Tailwind CSS, Base UI, TypeScript, copy-paste ready.`,
  path: "/blueprints",
  keywords: ["react blocks", "react ui blocks", "free react components", "react tailwind examples", "react image cropper", "react date picker", ...BASE_KEYWORDS],
  image: ogImagePath("blueprints", "overview"),
});

export default function BlueprintsPage() {
  return (
    <main id="main-content" className="flex flex-col gap-10">
      <JsonLd
        data={[
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Blueprints", path: "/blueprints" },
          ]),
          itemList({
            name: "React blueprints",
            description: "Free React and Tailwind CSS blueprints by category.",
            path: "/blueprints",
            items: BLUEPRINT_CATEGORIES.map((category) => ({
              name: `React ${category.title} examples`,
              path: `/blueprints/${category.slug}`,
            })),
          }),
        ]}
      />
      <header className="flex max-w-2xl flex-col gap-3">
        <h1 className="text-4xl font-semibold tracking-tight">Blueprints</h1>
        <p className="text-lg text-muted-foreground">
          {BLUEPRINT_COUNT} ready-made blueprints built with Vane&apos;s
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
