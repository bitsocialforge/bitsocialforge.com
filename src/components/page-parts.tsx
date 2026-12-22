import type { ReactNode } from "react";
import { rich } from "../i18n/context";
import { Icon, type IconName } from "./icon";

const accent = { hot: (words: string) => <span>{words}</span> };

/** The opening of every page except the home page. */
export function PageHead({
  label,
  title,
  intro,
  children,
}: {
  label?: ReactNode;
  title: string;
  intro: ReactNode;
  children: ReactNode;
}) {
  return (
    <header className="page-head">
      <div>
        {label && <p className="label">{label}</p>}
        <h1>{rich(title, accent)}</h1>
        <p className="lede">{intro}</p>
      </div>
      {children}
    </header>
  );
}

/** A long-read section: heading on the left, reading column on the right. */
export function Chapter({
  id,
  title,
  wide = false,
  children,
}: {
  id: string;
  title: string;
  /** Puts the heading on top, for content that needs the full width. */
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={wide ? "section chapter wide" : "section chapter"}
      aria-labelledby={`${id}-heading`}
    >
      <h2 id={`${id}-heading`}>{title}</h2>
      <div className="chapter-body">{children}</div>
    </section>
  );
}

/** Short statements, each with an icon. */
export function Facts({ items }: { items: { icon: IconName; title: string; text: ReactNode }[] }) {
  return (
    <dl className="facts">
      {items.map(({ icon, title, text }) => (
        <div key={title}>
          <dt>
            <Icon name={icon} />
            {title}
          </dt>
          <dd>{text}</dd>
        </div>
      ))}
    </dl>
  );
}
