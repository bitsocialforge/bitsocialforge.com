import { rich, useLanguage } from "../i18n/context";

// Handles, so they stay the same in every language.
const communities = ["gaming", "cooking", "chess", "gardens", "linux"];

/** Five communities behind one switch, or five communities with a switch each. */
export function Switchboard({ control }: { control: "company" | "owners" }) {
  const { board } = useLanguage().t.why;
  const company = control === "company";
  return (
    <figure className={`board ${control}`}>
      {company && (
        <>
          <label className="company-switch">
            <input type="checkbox" role="switch" defaultChecked />
            {board.company}
          </label>
          <svg viewBox="0 0 500 70" preserveAspectRatio="none" aria-hidden="true">
            {communities.map((name, index) => {
              const x = 50 + index * 100;
              return <path key={name} d={`M250 0C250 45 ${x} 20 ${x} 70`} />;
            })}
          </svg>
        </>
      )}
      <ul>
        {communities.map((name) => (
          <li key={name}>
            {!company && (
              <input
                type="checkbox"
                role="switch"
                defaultChecked
                aria-label={board.owner.replace("{name}", name)}
              />
            )}
            <span className="lamp" aria-hidden="true" />
            <b lang="en">{name}</b>
            <span className="when-open">{board.open}</span>
            <span className="when-closed">{board.closed}</span>
          </li>
        ))}
      </ul>
      <figcaption aria-live="polite">
        <span className="when-open">{rich(company ? board.companyOn : board.ownersOn)}</span>
        <span className="when-closed">{rich(company ? board.companyOff : board.ownersOff)}</span>
      </figcaption>
    </figure>
  );
}
