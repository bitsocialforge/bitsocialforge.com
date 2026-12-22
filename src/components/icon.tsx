import type { ReactNode } from "react";

// One 24px grid and one stroke for every icon on the site.
const shapes = {
  globe: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c5 5.4 5 12.6 0 18M12 3c-5 5.4-5 12.6 0 18" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m16 16 5 5" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  close: <path d="M6 6 18 18M18 6 6 18" />,
  key: (
    <>
      <circle cx="7.5" cy="12" r="4.5" />
      <path d="M12 12h9.5v4M17.5 12v3" />
    </>
  ),
  signature: <path d="M3 20h18M5 16l1-4L16 2.5l3 3L9 15l-4 1ZM13.5 5l3 3" />,
  community: (
    <>
      <path d="M12 7v4.5M10 13l-4 3M14 13l4 3" />
      <circle cx="12" cy="4.5" r="2.5" />
      <circle cx="12" cy="12.5" r="1" />
      <circle cx="4.5" cy="17.5" r="2.5" />
      <circle cx="19.5" cy="17.5" r="2.5" />
    </>
  ),
  home: <path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5.5h4V20" />,
  compete: (
    <>
      <rect x="3" y="4" width="8" height="16" rx="1.5" />
      <rect x="13" y="4" width="8" height="16" rx="1.5" />
      <path d="M6 8h2M6 11.5h2M16 8h2M16 11.5h2" />
    </>
  ),
  survive: (
    <>
      <path d="M6.5 6h11M5.5 8v8M18.5 8v8M6.5 18h11M7 7.5l3 2.5M17 7.5 14 10M7 16.5 10 14M17 16.5 14 14" />
      <circle cx="5" cy="6" r="2" />
      <circle cx="19" cy="6" r="2" />
      <circle cx="5" cy="18" r="2" />
      <circle cx="19" cy="18" r="2" />
      <circle cx="12" cy="12" r="2.5" strokeDasharray="1.5 1.5" />
    </>
  ),
  image: (
    <>
      <rect x="3" y="4.5" width="18" height="15" rx="2" />
      <circle cx="8.5" cy="9.5" r="1.5" />
      <path d="m4 17.5 5-4.5 3 2.5 4-4 4.5 4.5" />
    </>
  ),
  separate: (
    <>
      <circle cx="7" cy="12" r="4.5" />
      <circle cx="17" cy="12" r="4.5" />
      <path d="M12 3v18" strokeDasharray="2 2.5" />
    </>
  ),
  archive: <path d="M3 5h18v4H3ZM5 9v10.5h14V9M10 13h4" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3.5 2.5" />
    </>
  ),
  mail: <path d="M3 5.5h18v13H3ZM3.5 6.5 12 13l8.5-6.5" />,
  code: <path d="m8 7-5 5 5 5M16 7l5 5-5 5M13.5 4.5l-3 15" />,
  megaphone: <path d="M4 10v4h3.5L17 19V5L7.5 10ZM20 9.5c1.2 1.5 1.2 3.5 0 5M8 14.5 9.5 20" />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof shapes;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {shapes[name]}
    </svg>
  );
}
