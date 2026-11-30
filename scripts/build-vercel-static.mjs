import { cp, mkdir, rm, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, ".vercel-static");
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(resolve(root, "dist/client"), output, { recursive: true });

const workerUrl = pathToFileURL(resolve(root, "dist/server/index.js"));
workerUrl.searchParams.set("vercel-static", Date.now().toString());
const { default: worker } = await import(workerUrl.href);
const routes = [["/", "index.html"], ["/mobility", "mobility.html"], ["/mobility-lifestyle", "mobility-lifestyle.html"], ["/intel", "intel.html"], ["/distributors", "distributors.html"]];

for (const [pathname, filename] of routes) {
  const response = await worker.fetch(
    new Request(`https://afi-mobility.vercel.app${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
  if (!response.ok) throw new Error(`Unable to render ${pathname}: ${response.status}`);
  await writeFile(resolve(output, filename), await response.text(), "utf8");
}

console.log(`Prepared ${routes.length} interactive routes for Vercel.`);
