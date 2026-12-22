// The same languages, in the same order, as the bitsocial.net selector.
export const languages = [
  { code: "ar", label: "العربية", dir: "rtl" },
  { code: "bn", label: "বাংলা" },
  { code: "ca", label: "Català" },
  { code: "cs", label: "Čeština" },
  { code: "da", label: "Dansk" },
  { code: "de", label: "Deutsch" },
  { code: "el", label: "Ελληνικά" },
  { code: "en", label: "English" },
  { code: "es", label: "Español" },
  { code: "fa", label: "فارسی", dir: "rtl" },
  { code: "fi", label: "Suomi" },
  { code: "fil", label: "Filipino" },
  { code: "fr", label: "Français" },
  { code: "he", label: "עברית", dir: "rtl" },
  { code: "hi", label: "हिन्दी" },
  { code: "hu", label: "Magyar" },
  { code: "id", label: "Bahasa Indonesia" },
  { code: "it", label: "Italiano" },
  { code: "ja", label: "日本語" },
  { code: "ko", label: "한국어" },
  { code: "mr", label: "मराठी" },
  { code: "nl", label: "Nederlands" },
  { code: "no", label: "Norsk" },
  { code: "pl", label: "Polski" },
  { code: "pt", label: "Português" },
  { code: "ro", label: "Română" },
  { code: "ru", label: "Русский" },
  { code: "sq", label: "Shqip" },
  { code: "sv", label: "Svenska" },
  { code: "te", label: "తెలుగు" },
  { code: "th", label: "ไทย" },
  { code: "tr", label: "Türkçe" },
  { code: "uk", label: "Українська" },
  { code: "ur", label: "اردو", dir: "rtl" },
  { code: "vi", label: "Tiếng Việt" },
  { code: "zh", label: "中文" },
] as const;

export type LanguageCode = (typeof languages)[number]["code"];

export function directionOf(code: LanguageCode): "ltr" | "rtl" {
  return languages.some((language) => language.code === code && "dir" in language) ? "rtl" : "ltr";
}

/** English lives at the root. Every other language has its own folder. */
export function localizedPath(code: LanguageCode, path: string): string {
  if (code === "en" || !path.startsWith("/")) return path;
  return path === "/" ? `/${code}` : `/${code}${path}`;
}

/**
 * Runs in the head of the English pages, before anything paints. A saved choice wins, then the
 * browser's own languages. A link from this site to an English page is always followed, so English
 * also works in a new tab, or when the choice could not be saved. The function is serialized into the page, so it can't use imports.
 */
export function sendToPreferredLanguage(codes: readonly string[]): void {
  if (document.referrer.startsWith(`${location.origin}/`)) return;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem("language");
  } catch {
    // With storage blocked, a visitor who picks English would be sent away again on every page.
    return;
  }
  const aliases: Record<string, string> = { nb: "no", nn: "no", tl: "fil", iw: "he", in: "id" };
  for (const tag of [saved, navigator.language, ...(navigator.languages ?? [])]) {
    const base = tag?.toLowerCase().split(/[-_]/)[0] ?? "";
    const code = aliases[base] ?? base;
    if (!codes.includes(code)) continue;
    if (code !== "en") {
      const { pathname, search, hash } = location;
      location.replace(`/${code}${pathname === "/" ? "" : pathname}${search}${hash}`);
    }
    return;
  }
}
