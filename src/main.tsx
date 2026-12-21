import { inject } from "@vercel/analytics";
import "./lib/dev-tools";

// Treat limited resources and data saving as hints to skip decorative effects.
// Keep the static page if scripts are blocked or the browser reports no CPU count.
const device: Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } } =
  navigator;
if (
  device.hardwareConcurrency > 2 &&
  (device.deviceMemory === undefined || device.deviceMemory > 2) &&
  !device.connection?.saveData
) {
  document.documentElement.classList.add("effects");
}

// HTML and CSS handle the page, including the menu. Enhance its fit and dismissal.
const header = document.querySelector("header");
const menu = header?.querySelector("details");
const bar = header?.querySelector<HTMLElement>(".topbar-content");
const logo = bar?.querySelector("a");
const nav = bar?.querySelector("nav");

if (header && menu && bar && logo && nav && "ResizeObserver" in window) {
  const measure = () => {
    const compact = logo.offsetWidth + nav.offsetWidth + 160 > bar.clientWidth;
    header.dataset.compact = String(compact);
    if (!compact) menu.open = false;
  };
  const observer = new ResizeObserver(measure);
  for (const item of [bar, logo, nav]) observer.observe(item);
  measure();

  const closeOutside = (event: Event) => {
    if (menu.open && !header.contains(event.target as Node)) menu.open = false;
  };
  document.addEventListener("pointerdown", closeOutside);
  document.addEventListener("focusin", closeOutside);
  header.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) menu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (menu.open && event.key === "Escape") {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}

inject();
