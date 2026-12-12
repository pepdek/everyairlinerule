import type { NextConfig } from "next";

const config: NextConfig = {
  async rewrites() {
    return {
      // Markdown twins: /rules/x.md serves the same entry as /rules/x in text/markdown.
      beforeFiles: ["rules", "special-cases", "topics"].map((k) => ({
        source: `/${k}/:slug.md`,
        destination: `/md/${k}/:slug`,
      })),
      afterFiles: [],
      fallback: [],
    };
  },
};
export default config;
