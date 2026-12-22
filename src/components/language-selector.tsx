import { useLanguage } from "../i18n/context";
import { languages, localizedPath, type LanguageCode } from "../i18n/languages";
import { Icon } from "./icon";

// The browser opens and closes the panel by itself. `main.tsx` adds the search and focus.
const open = { command: "show-modal", commandfor: "languages" };
const close = { command: "close", commandfor: "languages" };

/** Shows the current language in the bar, or the word "Language" in the mobile menu. */
export function LanguageButton({ mobile = false }: { mobile?: boolean }) {
  const { lang, t } = useLanguage();
  const current = languages.find(({ code }) => code === lang)?.label;
  return (
    <button
      type="button"
      className="language-button"
      aria-haspopup="dialog"
      aria-label={mobile ? undefined : `${t.language.label}: ${current}`}
      {...open}
    >
      <Icon name="globe" />
      {mobile ? t.language.label : current}
    </button>
  );
}

/** Lets people find a language by its own name, its code, or its name in English or theirs. */
function searchText(code: LanguageCode, label: string, lang: LanguageCode): string {
  const names = [lang, "en"].map((locale) => new Intl.DisplayNames(locale, { type: "language" }));
  return [label, code, ...names.map((name) => name.of(code))].join(" ").toLowerCase();
}

export function LanguagePanel({ path }: { path: string }) {
  const { lang, t } = useLanguage();
  return (
    <dialog
      id="languages"
      className="language-panel"
      aria-labelledby="languages-title"
      {...{ closedby: "any" }}
    >
      <div className="language-head">
        <h2 id="languages-title">{t.language.title}</h2>
        <button type="button" aria-label={t.language.close} {...close}>
          <Icon name="close" />
        </button>
      </div>
      <div className="language-search" hidden>
        <Icon name="search" />
        <input
          type="search"
          placeholder={t.language.search}
          aria-label={t.language.search}
          autoComplete="off"
          spellCheck={false}
        />
      </div>
      <ul>
        {languages.map((language) => (
          <li key={language.code} data-search={searchText(language.code, language.label, lang)}>
            <a
              href={localizedPath(language.code, path)}
              lang={language.code}
              hrefLang={language.code}
              dir={"dir" in language ? language.dir : "ltr"}
              data-language={language.code}
              aria-current={language.code === lang ? "true" : undefined}
            >
              {language.label}
              {language.code === lang && <Icon name="check" />}
            </a>
          </li>
        ))}
      </ul>
      <p className="language-empty" role="status" hidden>
        {t.language.noResults}
      </p>
    </dialog>
  );
}
