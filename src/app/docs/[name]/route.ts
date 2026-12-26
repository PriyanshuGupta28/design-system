import { allComponents } from "../../_config/seo";
import { componentMarkdown } from "../../_lib/docs-markdown";

/** `/docs/button.md`: a component's docs page as Markdown, prerendered (see `_lib/docs-markdown.ts`). */
export function generateStaticParams() {
  return allComponents().map((item) => ({ name: `${item.slug}.md` }));
}

export async function GET(_request: Request, { params }: RouteContext<"/docs/[name]">) {
  const { name } = await params;
  const markdown = name.endsWith(".md") ? await componentMarkdown(name.slice(0, -".md".length)) : null;
  if (!markdown) return new Response("Not found\n", { status: 404 });
  return new Response(markdown, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
