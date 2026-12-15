import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tslOperatorPlugin from "vite-plugin-tsl-operator";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../vendor/aurelia/src"
);

const plugin = tslOperatorPlugin({ logs: false });
const transform = plugin.transform?.bind(plugin);

async function walk(dir, acc = []) {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full, acc);
    else if (entry.name.endsWith(".js")) acc.push(full);
  }
  return acc;
}

const files = await walk(root);
let changed = 0;
for (const file of files) {
  const code = await readFile(file, "utf8");
  if (!code.includes("Fn(")) continue;
  const result = await transform(code, file);
  const next = typeof result === "string" ? result : result?.code;
  if (next && next !== code) {
    await writeFile(file, next);
    changed += 1;
    console.log("transformed", path.relative(root, file));
  }
}
console.log(`Aurelia TSL transform done (${changed} files).`);
