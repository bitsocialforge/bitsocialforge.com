import assert from "node:assert/strict";
import { before, test } from "node:test";
import { build } from "vite";
import { directionOf, languages, sendToPreferredLanguage } from "../src/i18n/languages.ts";

const files = ["index.html", "rpc.html", "why.html", "about.html"];
const codes = languages.map(({ code }) => code);
const built = new Map<string, string>();
let styles = "";

function page(file: string): string {
  const html = built.get(file);
  assert.ok(html, `${file} was not built`);
  return html;
}

function match(html: string, pattern: RegExp): string {
  const value = pattern.exec(html)?.[1];
  assert.ok(value, `Nothing matches ${pattern}`);
  return value;
}

/** The address Vercel serves a file at. */
function urlOf(file: string): string {
  const path = file.replace(/(^|\/)index\.html$|\.html$/, "");
  return `https://bitsocialforge.com/${path}`;
}

/** The file behind a link such as /es/why or /es. */
function fileOf(path: string): string {
  const clean = path.replace(/^\/|\/$/g, "");
  if (built.has(`${clean}.html`)) return `${clean}.html`;
  return clean === "" ? "index.html" : `${clean}/index.html`;
}

before(async () => {
  const result = await build({ build: { write: false }, logLevel: "silent" });
  assert.ok("output" in result);
  for (const file of result.output) {
    if (file.type === "asset" && file.fileName.endsWith(".css")) styles += String(file.source);
    if (file.type === "asset" && /\.(html|xml)$/.test(file.fileName)) {
      built.set(file.fileName, String(file.source));
    }
  }
});

for (const code of codes) {
  const folder = code === "en" ? "" : `${code}/`;

  test(`${code}: every page has its content, language and navigation without scripts`, () => {
    for (const file of files) {
      const html = page(folder + file);
      assert.equal(match(html, /<html lang="([^"]+)"/), code);
      assert.equal(
        html.includes('<html lang="' + code + '" dir="rtl">'),
        directionOf(code) === "rtl",
      );
      assert.equal(html.match(/<h1\b/g)?.length, 1);
      assert.match(match(html, /<h1\b[^>]*>(.*?)<\/h1>/s).replaceAll(/<[^>]+>/g, ""), /\S/);
      assert.match(html, /<nav\b/);
      assert.match(html, /<footer\b/);
      assert.equal(html.match(/data-language="/g)?.length, codes.length);
      assert.ok(!html.includes("<!--forge"), `${folder + file} has an empty slot`);
      if (code !== "en") {
        assert.notEqual(match(html, /<title>([^<]+)</), match(page(file), /<title>([^<]+)</));
      }
    }
  });

  test(`${code}: every page has matching metadata`, () => {
    for (const file of files) {
      const html = page(folder + file);
      const url = urlOf(folder + file);
      assert.equal(match(html, /rel="canonical" href="([^"]+)"/), url);
      assert.equal(match(html, /property="og:url" content="([^"]+)"/), url);
      assert.equal(
        match(html, /property="og:title" content="([^"]+)"/),
        match(html, /<title>([^<]+)</),
      );
      assert.equal(
        match(html, /property="og:description" content="([^"]+)"/),
        match(html, /name="description" content="([^"]+)"/),
      );
      const alternates = [...html.matchAll(/hreflang="([^"]+)" href="(https:[^"]+)"/g)];
      assert.deepEqual(
        alternates.map(([, language, href]) => [language, href]),
        [
          ...codes.map((other) => [
            other === "fil" ? "tl" : other,
            urlOf((other === "en" ? "" : `${other}/`) + file),
          ]),
          ["x-default", urlOf(file)],
        ],
      );
    }
  });

  test(`${code}: links lead to pages and sections that exist`, () => {
    for (const file of files) {
      const links = page(folder + file).matchAll(/<a\b[^>]*\bhref="([/#][^"]*)"[^>]*>/g);
      for (const [tag, href = ""] of links) {
        const [path = "", section] = href.split("#");
        const html = page(path === "" ? folder + file : fileOf(path));
        if (section) assert.ok(html.includes(`id="${section}"`), `${href} has no target`);
        if (path && !tag.includes("data-language")) {
          assert.equal(match(html, /<html lang="([^"]+)"/), code, `${href} changes the language`);
        }
      }
    }
  });
}

test("the home page keeps the section that the Bitsocial docs link to", () => {
  assert.ok(page("index.html").includes('id="forge-rpc"'));
});

test("no animation runs forever, so an open tab does not keep the processor busy", () => {
  assert.match(styles, /@keyframes rise/);
  assert.doesNotMatch(styles, /\binfinite\b/);
});

test("the sitemap lists every page once", () => {
  const listed = [...page("sitemap.xml").matchAll(/<loc>([^<]+)</g)].map(([, url]) => url);
  const pages = [...built.keys()].filter((file) => file.endsWith(".html")).map(urlOf);
  assert.deepEqual(listed.sort(), pages.sort());
});

test("only English pages choose a language for the visitor", () => {
  for (const [file, html] of built) {
    if (!file.endsWith(".html")) continue;
    assert.equal(html.includes("location.replace"), files.includes(file), file);
  }
});

const visits: [what: string, saved: string | null, browser: string[], lands: string | null][] = [
  ["a browser in English stays", null, ["en-US", "it"], null],
  ["a browser in Italian moves", null, ["it-IT", "en"], "/it/why?a=1#forge"],
  ["Norwegian Bokmål uses Norwegian", null, ["nb-NO"], "/no/why?a=1#forge"],
  ["Tagalog uses Filipino", null, ["tl"], "/fil/why?a=1#forge"],
  ["an unknown language falls through to the next", null, ["eo", "fr"], "/fr/why?a=1#forge"],
  ["an unknown language alone stays", null, ["eo"], null],
  ["a saved choice wins over the browser", "de", ["it"], "/de/why?a=1#forge"],
  ["a saved choice of English stays", "en", ["it"], null],
];
function visit(getItem: () => string | null, browser: string[], referrer = ""): string | null {
  let landed: string | null = null;
  const run = new Function(
    "document",
    "localStorage",
    "navigator",
    "location",
    `(${sendToPreferredLanguage.toString()})(${JSON.stringify(codes)})`,
  );
  run(
    { referrer },
    { getItem },
    { languages: browser, language: browser[0] },
    {
      origin: "https://bitsocialforge.com",
      pathname: "/why",
      search: "?a=1",
      hash: "#forge",
      replace: (url: string) => (landed = url),
    },
  );
  return landed;
}

for (const [what, saved, browser, lands] of visits) {
  test(`first visit: ${what}`, () =>
    assert.equal(
      visit(() => saved, browser),
      lands,
    ));
}

test("a link from this site to an English page is followed", () => {
  assert.equal(
    visit(() => null, ["it"], "https://bitsocialforge.com/it/why"),
    null,
  );
  assert.equal(
    visit(() => null, ["it"], "https://bitsocial.net/"),
    "/it/why?a=1#forge",
  );
});

test("first visit: a browser that blocks storage stays, so English can be read", () => {
  const blocked = () => {
    throw new Error("Storage is blocked");
  };
  assert.equal(visit(blocked, ["it"]), null);
});
