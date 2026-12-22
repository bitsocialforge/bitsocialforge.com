import { useLanguage } from "../i18n/context";
import { docsUrl, imagesUrl } from "../lib/links";
import { ForgeMark } from "./forge-mark";
import { LanguageButton, LanguagePanel } from "./language-selector";
import { MobileMenu } from "./mobile-menu";

export function Topbar({ path }: { path: string }) {
  const { t, to } = useLanguage();
  // One word each, and only whole pages: ours first, then the sites we send people to.
  const links = [
    { label: t.nav.hosting, href: "/rpc" },
    { label: t.nav.images, href: imagesUrl },
    { label: t.nav.why, href: "/why" },
    { label: t.nav.docs, href: docsUrl },
    { label: t.nav.about, href: "/about" },
  ];
  const items = links.map(({ label, href }) => (
    <a
      key={href}
      href={to(href)}
      className="topbar-link"
      aria-current={href === path ? "page" : undefined}
    >
      {label}
    </a>
  ));

  return (
    <>
      <header className="topbar-shell">
        <div className="topbar-frosted">
          <div className="topbar-inner">
            <div className="topbar-content">
              <a
                className="topbar-brand"
                href={path === "/" ? "#" : to("/")}
                aria-label={t.nav.home}
              >
                <span className="topbar-brand-mark">
                  <ForgeMark />
                </span>
                <span className="topbar-brand-name" dir="ltr">
                  Bitsocial <em>Forge</em>
                </span>
              </a>
              <nav className="topbar-desktop-nav" aria-label={t.nav.main}>
                {items}
                <LanguageButton />
              </nav>
            </div>
          </div>
          <MobileMenu label={t.nav.menu}>
            {items}
            <LanguageButton mobile />
          </MobileMenu>
        </div>
      </header>
      <LanguagePanel path={path} />
    </>
  );
}
