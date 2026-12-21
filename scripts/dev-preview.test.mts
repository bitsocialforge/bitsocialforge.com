import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { test } from "node:test";
import { selectPreviewUrl } from "./local-server-utils.mts";

const direct = "http://127.0.0.1:4173";
const proxy = "https://bitsocialforge.localhost";
const instance = "this-worktree";

function response(id: string, status = 200) {
  return new Response(null, { status, headers: { "X-Forge-Instance": id } });
}

test("preview uses Portless once the route starts reaching this instance", async (t) => {
  const request = t.mock.method(globalThis, "fetch", async () => response(instance));
  request.mock.mockImplementationOnce(async () => new Response(null, { status: 502 }));
  assert.equal(await selectPreviewUrl(proxy, direct, instance), proxy);
  assert.equal(request.mock.callCount(), 2);
});

test("preview checks and returns the worktree URL including a custom Portless port", async (t) => {
  const url = "https://feature.bitsocialforge.localhost:1355";
  const request = t.mock.method(globalThis, "fetch", async () => response(instance));
  assert.equal(await selectPreviewUrl(url, direct, instance), url);
  assert.equal(request.mock.calls[0]?.arguments[0], url);
});

for (const [name, reply] of [
  ["a stale route", () => new Response(null, { status: 502 })],
  ["a different worktree", () => response("another-worktree")],
  ["a redirect", () => response(instance, 302)],
  [
    "an unreachable proxy",
    () => {
      throw new TypeError("Connection refused");
    },
  ],
] as const) {
  test(`preview uses this Vite listener for ${name}`, async (t) => {
    t.mock.method(globalThis, "fetch", reply);
    assert.equal(await selectPreviewUrl(proxy, direct, instance), direct);
  });
}

test(
  "a missing browser opener only warns and leaves the server running",
  { skip: process.platform === "win32" },
  () => {
    const utils = new URL("./local-server-utils.mts", import.meta.url);
    const result = spawnSync(
      process.execPath,
      [
        "--experimental-strip-types",
        "--input-type=module",
        "--eval",
        `import { openInBrowser } from "${utils}"; openInBrowser("${direct}");`,
      ],
      {
        encoding: "utf8",
        env: { ...process.env, PATH: "/nonexistent-forge-opener" },
      },
    );
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stderr, /Could not open .*ENOENT/);
  },
);
