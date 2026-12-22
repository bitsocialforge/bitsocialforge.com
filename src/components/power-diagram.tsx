import { useLanguage } from "../i18n/context";

const platform = [30, 80, 130, 180, 230];
const owners = [
  [32, 92],
  [80, 34],
  [130, 84],
  [182, 30],
  [228, 90],
  [84, 134],
  [178, 132],
];

function Switch({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <rect x="-32" y="-16" width="64" height="32" rx="16" className="switch" />
      <circle cx="16" r="11" className="knob" />
    </g>
  );
}

/** One switch for every community, or one for each. */
export function PowerDiagram() {
  const { platform: company, owners: community } = useLanguage().t.home.why;
  return (
    <div className="power">
      <figure>
        <svg viewBox="0 0 260 160" aria-hidden="true">
          {platform.map((x) => (
            <path key={x} d={`M130 28 ${x} 124`} />
          ))}
          <Switch x={130} y={28} />
          {platform.map((x, index) => (
            <circle key={x} cx={x} cy="124" r="10" className={index % 2 ? "closed" : "open"} />
          ))}
        </svg>
        <figcaption>
          <h3>{company.title}</h3>
          <p>{company.text}</p>
        </figcaption>
      </figure>
      <figure>
        <svg viewBox="0 0 260 160" aria-hidden="true">
          <path d="M32 92 80 34 130 84 182 30 228 90 178 132 130 84 84 134 32 92 M80 34 182 30 M84 134 178 132" />
          {owners.map(([x = 0, y = 0]) => (
            <Switch key={`${x}-${y}`} x={x} y={y} scale={0.55} />
          ))}
        </svg>
        <figcaption>
          <h3>{community.title}</h3>
          <p>{community.text}</p>
        </figcaption>
      </figure>
    </div>
  );
}
