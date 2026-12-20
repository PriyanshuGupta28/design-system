import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page, OG image and registry file is prerendered at build time and nothing
// revalidates at runtime, so the read-only static-assets cache is enough: the Worker
// serves the build output straight from Workers Static Assets (no R2/KV needed).
// Switch to the R2 cache if you add ISR / revalidateTag: https://opennext.js.org/cloudflare/caching
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
