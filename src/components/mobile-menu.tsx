import type { ReactNode } from "react";

export function MobileMenu({ children }: { children: ReactNode }) {
  return (
    <details className="mobile-menu">
      <summary className="topbar-hamburger" aria-label="Menu">
        <span className="topbar-hamburger-lines" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </summary>
      <nav className="mobile-menu-nav" aria-label="Mobile">
        {children}
      </nav>
    </details>
  );
}
