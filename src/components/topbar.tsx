import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ForgeMark } from "./forge-mark";
import { HamburgerButton } from "./hamburger-button";
import { MobileMenu } from "./mobile-menu";

const links = [
  { label: "How it works", href: "#forge-rpc" },
  { label: "Services", href: "#services" },
  { label: "Company", href: "#forge-role" },
  { label: "Developer docs", href: "https://docs.bitsocial.net" },
  { label: "Follow on X", href: "https://x.com/bitsocialforge" },
];

export function Topbar() {
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const header = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const brand = useRef<HTMLAnchorElement>(null);
  const navigation = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useLayoutEffect(() => {
    const bar = content.current;
    const logo = brand.current;
    const nav = navigation.current;
    if (!bar || !logo || !nav) return;

    // Keep the desktop links measurable when hidden so font and zoom changes
    // can switch the navigation without relying on a device breakpoint.
    const measure = () => {
      const needsMenu = logo.offsetWidth + nav.offsetWidth + 160 > bar.clientWidth;
      setCompact(needsMenu);
      if (!needsMenu) setOpen(false);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(bar);
    observer.observe(logo);
    observer.observe(nav);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("pointerdown", closeOutside);
    window.addEventListener("focusin", closeOutside);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("pointerdown", closeOutside);
      window.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  const items = links.map(({ label, href }) => (
    <a key={href} href={href} className="topbar-link" onClick={() => setOpen(false)}>
      {label}
    </a>
  ));

  return (
    <header className="topbar-shell" ref={header}>
      <div className={open ? "topbar-frosted is-expanded" : "topbar-frosted"}>
        <div className="topbar-inner">
          <div className="topbar-content" ref={content}>
            <a
              ref={brand}
              className="topbar-brand"
              href="#"
              aria-label="Bitsocial Forge home"
              onClick={() => setOpen(false)}
            >
              <span className="topbar-brand-mark">
                <ForgeMark />
              </span>
              <span className="topbar-brand-name">
                Bitsocial <em>Forge</em>
              </span>
            </a>
            <nav
              ref={navigation}
              className={compact ? "topbar-desktop-nav topbar-measure" : "topbar-desktop-nav"}
              aria-label="Main"
            >
              {items}
            </nav>
            {compact && (
              <HamburgerButton ref={toggle} isOpen={open} onClick={() => setOpen(!open)} />
            )}
          </div>
        </div>
        {compact && <MobileMenu isOpen={open}>{items}</MobileMenu>}
      </div>
    </header>
  );
}
