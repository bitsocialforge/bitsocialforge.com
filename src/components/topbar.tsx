import { ForgeMark } from "./forge-mark";
import { MobileMenu } from "./mobile-menu";

const links = [
  { label: "Why", href: "#why" },
  { label: "How it works", href: "#forge-rpc" },
  { label: "Services", href: "#services" },
  { label: "Company", href: "#forge-role" },
  { label: "Developer docs", href: "https://docs.bitsocial.net" },
  { label: "Follow on X", href: "https://x.com/bitsocialforge" },
];

export function Topbar() {
  const items = links.map(({ label, href }) => (
    <a key={href} href={href} className="topbar-link">
      {label}
    </a>
  ));

  return (
    <header className="topbar-shell">
      <div className="topbar-frosted">
        <div className="topbar-inner">
          <div className="topbar-content">
            <a className="topbar-brand" href="#" aria-label="Bitsocial Forge home">
              <span className="topbar-brand-mark">
                <ForgeMark />
              </span>
              <span className="topbar-brand-name">
                Bitsocial <em>Forge</em>
              </span>
            </a>
            <nav className="topbar-desktop-nav" aria-label="Main">
              {items}
            </nav>
          </div>
        </div>
        <MobileMenu>{items}</MobileMenu>
      </div>
    </header>
  );
}
