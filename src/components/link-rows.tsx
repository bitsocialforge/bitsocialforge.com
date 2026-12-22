import { Icon, type IconName } from "./icon";

/** A short list of destinations. The whole row is the link. */
export function LinkRows({
  rows,
}: {
  rows: { title: string; text: string; href: string; icon?: IconName }[];
}) {
  return (
    <ul className="link-rows">
      {rows.map(({ title, text, href, icon }) => (
        <li key={title}>
          <a href={href} className={href.startsWith("http") ? "external" : undefined}>
            {icon && <Icon name={icon} />}
            <span>
              <b>
                <bdi>{title}</bdi>
              </b>
              {text}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
