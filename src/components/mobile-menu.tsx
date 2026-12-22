import type { ReactNode } from "react";

export function MobileMenu({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="mobile-menu">
      <summary className="topbar-hamburger" aria-label={label}>
        <span className="topbar-hamburger-lines" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </summary>
      <nav className="mobile-menu-nav" aria-label={label}>
        {children}
      </nav>
    </details>
  );
}
