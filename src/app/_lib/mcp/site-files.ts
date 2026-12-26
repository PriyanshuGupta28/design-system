import { getCloudflareContext } from "@opennextjs/cloudflare";

import type { RegistryIndex, RegistryItem } from "../registry";

/*
 * The MCP server's data is the site's own prerendered files (`/r/*.json`,
 * `/docs/*.md`). It runs at request time, when the source tree is not on disk
 * (Cloudflare Workers), so it asks the site for them instead of reading `src/`.
 *
 * The address never comes from the request, and callers only pass names they
 * have checked, so a client cannot point this at another host or path.
 */
async function fetchSiteFile(path: string): Promise<Response | null> {
  const onWorkers = typeof navigator !== "undefined" && navigator.userAgent === "Cloudflare-Workers";
  // On Workers, the binding calls this same Worker without leaving Cloudflare.
  const self = onWorkers ? getCloudflareContext().env.WORKER_SELF_REFERENCE : undefined;
  const response = self
    ? await self.fetch(`https://self${path}`)
    : await fetch(`http://localhost:${process.env.PORT ?? 3000}${path}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error(`${path} answered ${response.status}`);
  return response as Response;
}

/** File names are lowercase words and numbers joined by hyphens. */
const NAME = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export async function fetchRegistryItem(name: string): Promise<RegistryItem | null> {
  if (!NAME.test(name)) return null;
  const response = await fetchSiteFile(`/r/${name}.json`);
  return response ? ((await response.json()) as RegistryItem) : null;
}

export async function fetchRegistryIndex(): Promise<RegistryIndex> {
  const response = await fetchSiteFile("/r/registry.json");
  if (!response) throw new Error("The registry index is missing");
  return (await response.json()) as RegistryIndex;
}

export async function fetchComponentDocs(name: string): Promise<string | null> {
  if (!NAME.test(name)) return null;
  const response = await fetchSiteFile(`/docs/${name}.md`);
  return response ? response.text() : null;
}
