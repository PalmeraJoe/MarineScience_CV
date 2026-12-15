import type { NextConfig } from "next";
import path from "path";

const threeAddons = path.resolve(
  process.cwd(),
  "node_modules/three/examples/jsm"
);

const nextConfig: NextConfig = {
  reactStrictMode: false,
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
