import { inject } from "@vercel/analytics";
import "./lib/dev-tools";

// Without a graphics card, the processor draws every animated frame. The browser refuses this
// context when it would be slow, for example with hardware acceleration turned off.
function hasFastGraphics(): boolean {
  const context = document
    .createElement("canvas")
    .getContext("webgl", { failIfMajorPerformanceCaveat: true });
  context?.getExtension("WEBGL_lose_context")?.loseContext();
  return context !== null;
}

// Treat limited resources and data saving as hints to skip decorative effects.
// Keep the static page if scripts are blocked or the browser reports no CPU count.
const device: Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } } =
  navigator;
if (
  device.hardwareConcurrency > 2 &&
  (device.deviceMemory === undefined || device.deviceMemory > 2) &&
  !device.connection?.saveData &&
  hasFastGraphics()
) {
  document.documentElement.classList.add("effects");
}

// The embers stop after about 30 seconds, and that time also passes while the page is out of sight.
// Fresh elements start the animation again for whoever comes back to the page.
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState !== "visible") return;
  const embers = document.querySelector(".embers");
  embers?.replaceWith(embers.cloneNode(true));
});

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

  const closeOutside = ({ target }: Event) => {
    if (!menu.open || !(target instanceof Element)) return;
    if (!header.contains(target) && !target.closest("dialog")) menu.open = false;
  };
  document.addEventListener("pointerdown", closeOutside);
  document.addEventListener("focusin", closeOutside);
  header.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) menu.open = false;
  });
  document.addEventListener("keydown", (event) => {
    if (menu.open && event.key === "Escape" && !document.querySelector("dialog[open]")) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}

// The language panel opens without script. Add the search, and remember the choice.
const panel = document.querySelector<HTMLDialogElement>("#languages");
const search = panel?.querySelector("input");
if (panel && search) {
  const options = [...panel.querySelectorAll<HTMLElement>("[data-search]")];
  const empty = panel.querySelector<HTMLElement>(".language-empty");
  const visibleLinks = () =>
    options.filter((option) => !option.hidden).flatMap((option) => option.querySelector("a") ?? []);

  const filter = () => {
    const query = search.value.trim().toLowerCase();
    for (const option of options) option.hidden = !option.dataset.search?.includes(query);
    if (empty) empty.hidden = visibleLinks().length > 0;
  };
  search.closest("div")?.removeAttribute("hidden");
  search.addEventListener("input", filter);

  for (const button of document.querySelectorAll(".language-button")) {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      search.value = "";
      filter();
      panel.showModal();
      // On a phone this would cover the list with the keyboard.
      if (matchMedia("(pointer: fine)").matches) search.focus();
      panel.querySelector("[aria-current]")?.scrollIntoView({ block: "center" });
    });
  }
  panel.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    // The panel's own padding and gaps are not the backdrop.
    const { left, right } = panel.getBoundingClientRect();
    const outside = event.clientX < left || event.clientX > right;
    if ((event.target === panel && outside) || event.target.closest("[command=close]")) {
      panel.close();
    }
    const choice = event.target.closest<HTMLAnchorElement>("a[data-language]");
    if (!choice) return;
    choice.hash = location.hash;
    try {
      localStorage.setItem("language", choice.dataset.language ?? "en");
    } catch {
      // Storage can be blocked. The link still opens the chosen language.
    }
  });
  panel.addEventListener("keydown", (event) => {
    // While typing Japanese or Chinese, these keys belong to the input method. Safari only says so
    // with the old key code 229.
    if (event.isComposing || event.keyCode === 229) return;
    const links = visibleLinks();
    if (event.key === "Enter" && event.target === search) links[0]?.click();
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step || links.length === 0) return;
    event.preventDefault();
    const index = links.findIndex((item) => item === document.activeElement);
    const next = index < 0 && step < 0 ? links.length - 1 : index + step;
    links[(next + links.length) % links.length]?.focus();
  });
}

inject();
