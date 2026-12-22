import { rich, useLanguage } from "../i18n/context";
import { archiveUrls, docsUrl, githubUrl, imagesUrl, xUrl } from "../lib/links";
import { ForgeMark } from "./forge-mark";

export function SiteFooter() {
  const { t, to, toBitsocial } = useLanguage();
  const links = [
    { label: "Forge RPC", href: to("/rpc") },
    { label: "Forge Images", href: imagesUrl },
    { label: "5archive", href: archiveUrls.boards },
    { label: "Seedit Archive", href: archiveUrls.communities },
    { label: t.nav.why, href: to("/why") },
    { label: t.nav.about, href: to("/about") },
    { label: "Bitsocial", href: toBitsocial() },
    { label: t.nav.docs, href: docsUrl },
    { label: "GitHub", href: githubUrl },
    { label: "X", href: xUrl },
  ];
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-brand">
          <ForgeMark />
          <span dir="ltr">© 2026 Bitsocial Forge Inc.</span>
        </div>
        <nav className="foot-links" aria-label={t.nav.footer}>
          {links.map(({ label, href }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <p className="colophon">{rich(t.footer.colophon, { b: (words) => <b>{words}</b> })}</p>
      </div>
    </footer>
  );
}
