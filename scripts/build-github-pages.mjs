#!/usr/bin/env node
/**
 * GitHub Pages only serves static files. Next.js `output: "export"` cannot
 * emit App Router route handlers, so API routes are moved aside for the
 * Pages build and restored afterwards.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const apiDir = path.join(root, "src", "app", "api");
const stashDir = path.join(root, ".tmp-api");

function restoreApiRoutes() {
  if (fs.existsSync(stashDir) && !fs.existsSync(apiDir)) {
    fs.renameSync(stashDir, apiDir);
  }
}

if (fs.existsSync(stashDir)) {
  fs.rmSync(stashDir, { recursive: true, force: true });
}

if (fs.existsSync(apiDir)) {
  fs.renameSync(apiDir, stashDir);
}

const result = spawnSync("npx", ["next", "build"], {
  stdio: "inherit",
  env: { ...process.env, GITHUB_PAGES: "true" },
  shell: process.platform === "win32",
});

restoreApiRoutes();
process.exit(result.status ?? 1);
