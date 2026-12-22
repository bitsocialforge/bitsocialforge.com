import type { ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { Atmosphere } from "./components/atmosphere";
import { SiteFooter } from "./components/site-footer";
import { Topbar } from "./components/topbar";
import { LanguageProvider } from "./i18n/context";
import {
  directionOf,
  languages,
  localizedPath,
  sendToPreferredLanguage,
  type LanguageCode,
} from "./i18n/languages";
import { strings } from "./i18n/strings";
import { About } from "./pages/about";
import { Home } from "./pages/home";
import { Rpc } from "./pages/rpc";
import { Why } from "./pages/why";

const origin = "https://bitsocialforge.com";

/** Every page of the site. `file` is its HTML shell and `name` is its key in the strings files. */
export const pages = [
  { file: "index.html", path: "/", name: "home", Page: Home },
  { file: "rpc.html", path: "/rpc", name: "rpc", Page: Rpc },
  { file: "why.html", path: "/why", name: "why", Page: Why },
  { file: "about.html", path: "/about", name: "about", Page: About },
] as const satisfies { file: string; path: string; name: string; Page: ComponentType }[];

export type SitePage = (typeof pages)[number];

export const codes = languages.map(({ code }) => code).filter((code) => strings[code]);

function textFor(lang: LanguageCode) {
  const t = strings[lang];
  if (!t) throw new Error(`There are no strings for ${lang}`);
  return t;
}

function absolute(lang: LanguageCode, path: string): string {
  return origin + localizedPath(lang, path);
}

/** Every address on the site, for the sitemap. */
export function addresses(): string[] {
  return pages.flatMap(({ path }) => codes.map((lang) => absolute(lang, path)));
}

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Bitsocial Forge Inc.",
  url: origin,
  logo: `${origin}/assets/logo.svg`,
  sameAs: ["https://x.com/bitsocialforge", "https://github.com/bitsocialforge"],
};

function escape(text: string): string {
  return text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
}

function renderHead({ path, name }: SitePage, lang: LanguageCode): string {
  const { title, description } = textFor(lang).meta[name];
  const url = absolute(lang, path);
  const meta = (key: "name" | "property", id: string, content: string) =>
    `<meta ${key}="${id}" content="${escape(content)}" />`;
  return [
    `<title>${escape(title)}</title>`,
    meta("name", "description", description),
    `<link rel="canonical" href="${url}" />`,
    ...codes.map(
      // Search engines only read two-letter codes, and Filipino has none of its own.
      (code) =>
        `<link rel="alternate" hreflang="${code === "fil" ? "tl" : code}" href="${absolute(code, path)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${absolute("en", path)}" />`,
    meta("property", "og:type", "website"),
    meta("property", "og:url", url),
    meta("property", "og:title", title),
    meta("property", "og:description", description),
    lang === "en" &&
      `<script>(${sendToPreferredLanguage.toString()})(${JSON.stringify(codes)})</script>`,
    name === "home" &&
      `<script type="application/ld+json">${JSON.stringify(organization)}</script>`,
  ]
    .filter(Boolean)
    .join("\n  ");
}

function renderBody({ path, Page }: SitePage, lang: LanguageCode): string {
  return renderToStaticMarkup(
    <LanguageProvider lang={lang} t={textFor(lang)}>
      <Atmosphere />
      <Topbar path={path} />
      <main>
        <Page />
      </main>
      <SiteFooter />
    </LanguageProvider>,
  );
}

/** The three parts of an HTML shell that depend on the page and its language. */
export function render(page: SitePage, lang: LanguageCode) {
  const dir = directionOf(lang);
  return {
    html: dir === "rtl" ? `<html lang="${lang}" dir="rtl">` : `<html lang="${lang}">`,
    head: renderHead(page, lang),
    body: renderBody(page, lang),
  };
}

/** Finds the page and language behind an address such as /es/why, /why or /why.html. */
export function resolve(url: string): { page: SitePage; lang: LanguageCode } | undefined {
  const [pathname = "/"] = url.split(/[?#]/);
  const [, first = "", rest = ""] = /^\/([^/]*)(.*)$/.exec(pathname) ?? [];
  const code = codes.find((candidate) => candidate === first && candidate !== "en");
  const path = (code ? rest || "/" : pathname).replace(/^\/index\.html$|\.html$/, "") || "/";
  const page = pages.find((candidate) => candidate.path === path);
  return page && { page, lang: code ?? "en" };
}
