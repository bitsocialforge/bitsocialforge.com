import type { ReactNode } from "react";

export function MobileMenu({ isOpen, children }: { isOpen: boolean; children: ReactNode }) {
  return (
    <div
      id="mobile-menu"
      className={isOpen ? "mobile-menu is-open" : "mobile-menu"}
      inert={!isOpen}
    >
      <div className="mobile-menu-inner">
        <nav className="mobile-menu-nav" aria-label="Mobile">
          {children}
        </nav>
      </div>
    </div>
  );
}
