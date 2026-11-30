import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

async function expectPage(pathname, patterns) {
  const response = await render(pathname);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  for (const pattern of patterns) assert.match(html, pattern);
  assert.doesNotMatch(html, /Your site is taking shape|Building your site/);
}

test("server-renders the Project Freedom proposal", async () => {
  await expectPage("/", [/PROJECT FREEDOM/, /Executive Summary/, /Open Live Demo/]);
});

test("server-renders the Performance Driven mobility site", async () => {
  await expectPage("/mobility", [/FREEDOM/, /REDEFINED/, /Built for every kind of freedom/, /Become an authorized dealer/, /Ask Affi AI/, /Performance Driven/]);
});

test("server-renders the Lifestyle Premium mobility site", async () => {
  await expectPage("/mobility-lifestyle", [/Designed for/, /Built for/, /Freedom looks different for everyone/, /Ask Affi AI/, /Lifestyle Premium/]);
});

test("server-renders the AFI Intel operations portal", async () => {
  await expectPage("/intel", [/AFI INTEL/, /Command Center/, /Inventory/, /Purchasing/, /Intelligence/]);
});

 test("server-renders distributor demo entry", async () => { await expectPage("/distributors", [/AUTHORIZED DISTRIBUTOR NETWORK/, /Welcome back/, /Enter distributor demo/, /No real credentials|no real credentials/]); });
