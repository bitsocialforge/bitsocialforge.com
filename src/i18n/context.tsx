import { createContext, Fragment, useContext, type ReactNode } from "react";
import { localizedPath, type LanguageCode } from "./languages";
import type en from "./en.json";

export type Strings = typeof en;

const LanguageContext = createContext<{ lang: LanguageCode; t: Strings } | null>(null);

export function LanguageProvider({
  lang,
  t,
  children,
}: {
  lang: LanguageCode;
  t: Strings;
  children: ReactNode;
}) {
  return <LanguageContext value={{ lang, t }}>{children}</LanguageContext>;
}

export function useLanguage() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useLanguage needs a LanguageProvider");
  const { lang } = value;
  return {
    ...value,
    /** A page of this site, in the reader's language. */
    to: (path: string) => localizedPath(lang, path),
    /** A page of bitsocial.net, which has the same languages. */
    toBitsocial: (path = "") =>
      `https://bitsocial.net${path}${lang === "en" ? "" : `?lang=${lang}`}`,
  };
}

/**
 * Turns a translated sentence into elements. A line break becomes <br>, and `<name>words</name>`
 * becomes whatever `tags.name` returns, so translators can move a link within its sentence.
 */
export function rich(
  text: string,
  tags: Record<string, (words: string) => ReactNode> = {},
): ReactNode {
  const parts: ReactNode[] = [];
  let end = 0;
  // In right-to-left text, the punctuation that ends a Latin name would jump to its other side.
  for (const match of text.matchAll(
    /<(\w+)>(.*?)<\/\1>|\n|Bitsocial Forge Inc\.|Pancakes or waffles\?/g,
  )) {
    const [whole, name, words = ""] = match;
    parts.push(text.slice(end, match.index));
    if (name) {
      const render = tags[name];
      if (!render) throw new Error(`No element is defined for <${name}> in "${text}"`);
      parts.push(render(words));
    } else {
      parts.push(whole === "\n" ? <br /> : <bdi>{whole}</bdi>);
    }
    end = match.index + whole.length;
  }
  parts.push(text.slice(end));
  return parts.map((part, index) => <Fragment key={index}>{part}</Fragment>);
}

/** A link inside a translated sentence. */
export function link(href: string) {
  return (words: string) => <a href={href}>{words}</a>;
}
