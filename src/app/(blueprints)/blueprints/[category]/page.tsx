import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BLUEPRINT_CATEGORIES } from "@/blueprints/registry";

import { BlueprintCard } from "../../../_components/blueprints/blueprint-card";
import { JsonLd } from "../../../_components/seo/json-ld";
import { blueprintMetadata, blueprintSeo } from "../../../_config/seo";
import { breadcrumbList, itemList } from "../../../_lib/structured-data";

export function generateStaticParams() {
  return BLUEPRINT_CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blueprints/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  return blueprintMetadata(slug);
}

/** The URL-specific part, kept inside Suspense so the app shell stays shareable between links. */
async function CategoryContent({ params }: Pick<PageProps<"/blueprints/[category]">, "params">) {
  const { category: slug } = await params;
  const category = BLUEPRINT_CATEGORIES.find((c) => c.slug === slug);
  const seo = blueprintSeo(slug);
  if (!category || !seo) notFound();
  const path = `/blueprints/${category.slug}`;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbList([
            { name: "Home", path: "/" },
            { name: "Blueprints", path: "/blueprints" },
            { name: category.title, path },
          ]),
          itemList({
            name: `React ${seo.noun} examples`,
            description: `${seo.count} free React ${seo.noun} examples with Tailwind CSS and Base UI.`,
            path,
            items: category.ids.map((id, index) => ({
              name: `${category.title} ${String(index + 1).padStart(2, "0")}`,
              path: `${path}#${id}`,
            })),
          }),
        ]}
      />
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">
          React {seo.noun} components: {category.ids.length} free examples
        </h1>
        <p className="max-w-3xl text-muted-foreground">
          {category.ids.length} accessible React {seo.noun} blueprint
          {category.ids.length === 1 ? "" : "s"} built with Tailwind CSS and Base UI. Copy the code
          or install any one with a single command. Related: {seo.keywords.slice(4, 8).join(", ")}.
        </p>
      </header>
      <div className="grid grid-cols-12 gap-4">
        {category.ids.map((id) => (
          <BlueprintCard key={id} id={id} />
        ))}
      </div>
    </>
  );
}

export default function BlueprintsCategoryPage({ params }: PageProps<"/blueprints/[category]">) {
  return (
    <main id="main-content" className="flex flex-col gap-8">
      <Suspense fallback={<div className="h-24" aria-hidden="true" />}>
        <CategoryContent params={params} />
      </Suspense>
    </main>
  );
}
