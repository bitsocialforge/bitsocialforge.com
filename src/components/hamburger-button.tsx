import type { Ref } from "react";

type HamburgerButtonProps = {
  ref: Ref<HTMLButtonElement>;
  isOpen: boolean;
  onClick: () => void;
};

export function HamburgerButton({ ref, isOpen, onClick }: HamburgerButtonProps) {
  return (
    <button
      ref={ref}
      type="button"
      className="topbar-hamburger"
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-controls="mobile-menu"
      aria-expanded={isOpen}
    >
      <span aria-hidden="true" />
      <span aria-hidden="true" />
      <span aria-hidden="true" />
    </button>
  );
}
