import { registryItem, registryNames } from "../../_lib/registry";

/** `/r/button.json`: the install registry item for one component (see `_lib/registry.ts`). */
export function generateStaticParams() {
  return registryNames().map((name) => ({ name: `${name}.json` }));
}

export async function GET(_request: Request, { params }: RouteContext<"/r/[name]">) {
  const { name } = await params;
  const item = name.endsWith(".json") ? registryItem(name.slice(0, -".json".length)) : null;
  if (!item) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(item);
}
