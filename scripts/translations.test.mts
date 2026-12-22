import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { languages } from "../src/i18n/languages.ts";

type Tree = string | Tree[] | { [key: string]: Tree };

function read(code: string): Tree {
  return JSON.parse(readFileSync(new URL(`../src/i18n/${code}.json`, import.meta.url), "utf8"));
}

/** Lists every string with its address, such as `home.preview.steps.0`. */
function flatten(tree: Tree, path = ""): [string, string][] {
  if (typeof tree === "string") return [[path, tree]];
  return Object.entries(tree).flatMap(([key, value]) =>
    flatten(value, path ? `${path}.${key}` : key),
  );
}

/** The parts of a string that code depends on. */
function markup(text: string): string[] {
  return [...(text.match(/<\/?\w+>|\{\w+\}/g) ?? [])].sort();
}

const english = flatten(read("en"));

const only = process.env.TRANSLATIONS?.split(",");
for (const { code } of languages) {
  if (code === "en" || (only && !only.includes(code))) continue;
  test(`${code} translates every string and keeps its links`, () => {
    assert.ok(existsSync(new URL(`../src/i18n/${code}.json`, import.meta.url)), "missing file");
    const local = flatten(read(code));
    assert.deepEqual(
      local.map(([key]) => key),
      english.map(([key]) => key),
      "the keys differ from en.json",
    );
    const translated = new Map(local);
    let same = 0;
    for (const [key, source] of english) {
      const text = translated.get(key) ?? "";
      assert.ok(text.trim() === text && text !== "", `${key} is empty or padded with spaces`);
      assert.deepEqual(markup(text), markup(source), `${key} has different tags or placeholders`);
      assert.ok(source.includes("\n") || !text.includes("\n"), `${key} adds a line break`);
      if (text === source && /\s/.test(source)) same += 1;
    }
    assert.ok(same <= 3, `${same} sentences are still in English`);
  });
}
