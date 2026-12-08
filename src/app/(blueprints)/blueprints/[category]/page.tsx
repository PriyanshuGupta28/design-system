import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { BLUEPRINT_CATEGORIES } from "@/blueprints/registry";

import { BlueprintCard } from "../../../_components/blueprints/blueprint-card";

export function generateStaticParams() {
  return BLUEPRINT_CATEGORIES.map((category) => ({ category: category.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/blueprints/[category]">): Promise<Metadata> {
  const { category: slug } = await params;
  const category = BLUEPRINT_CATEGORIES.find((c) => c.slug === slug);
  return { title: category ? `${category.title} · Blueprints` : "Blueprints" };
}

/** The URL-specific part, kept inside Suspense so the app shell stays shareable between links. */
async function CategoryContent({ params }: Pick<PageProps<"/blueprints/[category]">, "params">) {
  const { category: slug } = await params;
  const category = BLUEPRINT_CATEGORIES.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <>
      <header className="flex flex-col gap-2">
        <h1 className="text-3xl font-semibold tracking-tight">{category.title}</h1>
        <p className="text-muted-foreground">
          {category.ids.length} blueprint{category.ids.length === 1 ? "" : "s"}, built with this
          design system.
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
