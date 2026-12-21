import assert from "node:assert/strict";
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
