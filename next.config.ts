import type { NextConfig } from "next";
import { redirects } from "./src/content/redirects";

const nextConfig: NextConfig = {
  // Marketing-managed redirects (archived pages, renamed URLs): src/content/redirects.ts
  async redirects() {
    return redirects.map((r) => ({ source: r.from, destination: r.to, permanent: r.permanent }));
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
