import { registryIndex, registryItem, registryNames } from "../../_lib/registry";

/** `/r/button.json`: the install registry item for one component; `/r/registry.json`: the index (see `_lib/registry.ts`). */
export function generateStaticParams() {
  return registryNames().map((name) => ({ name: `${name}.json` }));
}

export async function GET(_request: Request, { params }: RouteContext<"/r/[name]">) {
  const { name } = await params;
  // Known names are prerendered, so this only runs for unknown ones. On Cloudflare
  // Workers (OpenNext) the source tree is not on disk, so a filesystem read throws:
  // answer 404 rather than 500.
  let item = null;
  try {
    if (name === "registry.json") item = registryIndex();
    else if (name.endsWith(".json")) item = registryItem(name.slice(0, -".json".length));
  } catch {
    item = null;
  }
  if (!item) return Response.json({ error: "Not found" }, { status: 404 });
  return Response.json(item);
}
