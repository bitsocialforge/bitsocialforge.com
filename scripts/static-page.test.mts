import assert from "node:assert/strict";
import { test } from "node:test";
import { build } from "vite";

test("the built page includes the content and navigation before any scripts run", async () => {
  const result = await build({ build: { write: false }, logLevel: "silent" });
  assert.ok("output" in result);
  const index = result.output.find((file) => file.fileName === "index.html");
  assert.ok(index?.type === "asset");
  const html = String(index.source);
  assert.match(html, /<h1\b[^>]*>[^<\s]/);
  assert.match(html, /<nav\b/);
  assert.match(html, /<footer\b/);
  for (const section of ["forge-rpc", "services", "forge-role"]) {
    assert.ok(html.includes(`href="#${section}"`), `Missing link to ${section}`);
    assert.ok(html.includes(`id="${section}"`), `Missing section ${section}`);
  }
});
