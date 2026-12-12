import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every content page is prerendered, so the cache ships with the static assets (no R2 needed).
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
