import type { ReactNode } from "react";

export function MobileMenu({ isOpen, children }: { isOpen: boolean; children: ReactNode }) {
  return (
    <nav id="mobile-menu" aria-label="Mobile" hidden={!isOpen}>
      {children}
    </nav>
  );
}
