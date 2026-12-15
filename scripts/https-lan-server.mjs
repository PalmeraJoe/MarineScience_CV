/**
 * Serve the production Next build over HTTPS so WebGPU (jellyfish)
 * works on LAN IPs — browsers only expose navigator.gpu in secure contexts.
 */
import { createServer } from "node:https";
import { parse } from "node:url";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import next from "next";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");
const port = Number(process.env.PORT || 3000);
const hostname = "0.0.0.0";

const pfx = readFileSync(join(root, "certs", "lan.pfx"));
const passphrase = process.env.HTTPS_PFX_PASS || "onepage";

const app = next({ dev: false, hostname, port, dir: root });
const handle = app.getRequestHandler();

await app.prepare();

createServer({ pfx, passphrase }, (req, res) => {
  const parsedUrl = parse(req.url, true);
  handle(req, res, parsedUrl);
}).listen(port, hostname, () => {
  console.log(`HTTPS ready`);
  console.log(`  Local:   https://localhost:${port}`);
  console.log(`  Network: https://192.168.1.135:${port}`);
  console.log(`Accept the self-signed cert warning once, then WebGPU jellyfish match localhost.`);
});
