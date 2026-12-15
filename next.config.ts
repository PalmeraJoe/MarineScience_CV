import type { NextConfig } from "next";
import path from "path";

const threeAddons = path.resolve(
  process.cwd(),
  "node_modules/three/examples/jsm"
);

/** GitHub Pages serves under /MarineScience_CV */
const isGhPages = process.env.GITHUB_PAGES === "true";
const basePath = isGhPages ? "/MarineScience_CV" : "";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  ...(isGhPages
    ? {
        output: "export" as const,
        basePath,
        assetPrefix: basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
  // Hostnames only (no scheme/port) — needed so LAN clients get CSS/JS in `next dev`
  allowedDevOrigins: ["192.168.1.135", "127.0.0.1"],
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      "three/addons": threeAddons,
    };
    return config;
  },
  turbopack: {
    resolveAlias: {
      "three/addons": threeAddons,
    },
  },
  experimental: {
    optimizePackageImports: ["lucide-react", "framer-motion"],
  },
};

export default nextConfig;
