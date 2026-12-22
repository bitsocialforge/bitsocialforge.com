// Ember marks whoever controls something. Pale dots are communities and their readers.

type Point = readonly [x: number, y: number];

function Dots({
  points,
  r,
  className,
}: {
  points: readonly Point[];
  r: number;
  className: string;
}) {
  return points.map(([cx, cy]) => (
    <circle key={`${cx} ${cy}`} cx={cx} cy={cy} r={r} className={className} />
  ));
}

function lines(pairs: readonly (readonly [Point, Point])[]): string {
  return pairs.map(([a, b]) => `M${a.join(" ")} ${b.join(" ")}`).join("");
}

function distance(a: Point, b: Point): number {
  return Math.hypot(a[0] - b[0], a[1] - b[1]);
}

/** Links each point to its nearest neighbours. */
function mesh(points: readonly Point[], neighbours: number): [Point, Point][] {
  return points.flatMap((point) =>
    points
      .filter((other) => other !== point)
      .toSorted((a, b) => distance(point, a) - distance(point, b))
      .slice(0, neighbours)
      .map((other): [Point, Point] => [point, other]),
  );
}

/** Spreads points over a disc the way seeds fill a sunflower. */
function spread(count: number, [cx, cy]: Point, width: number, height: number): Point[] {
  return Array.from({ length: count }, (_, index) => {
    const radius = Math.sqrt((index + 0.9) / count);
    const angle = (index + 1) * 2.39996;
    return [
      Math.round(cx + Math.cos(angle) * radius * width),
      Math.round(cy + Math.sin(angle) * radius * height),
    ];
  });
}

/* ---- the Reddit protest, one scene per date ---- */

const subreddits: Point[] = [30, 75, 120, 165, 210].map((x) => [x, 122]);
const company: Point = [120, 34];

export type Scene = "price" | "dark" | "warning" | "taken";

export function ProtestScene({ scene }: { scene: Scene }) {
  const dark = scene === "dark" || scene === "warning";
  const taken = subreddits.filter((_, index) => scene === "taken" && index === 3);
  const rest = subreddits.filter((point) => !taken.includes(point));
  return (
    <svg className="drawing" viewBox="0 0 240 150" aria-hidden="true">
      <path
        className={dark ? "faint" : undefined}
        d={lines(rest.map((point) => [company, point]))}
      />
      <path className="strong" d={lines(taken.map((point) => [company, point]))} />
      <rect className="ember" x="88" y="18" width="64" height="32" rx="16" />
      <circle className="hole" cx="136" cy="34" r="11" />
      <Dots points={rest} r={9} className={dark ? "closed" : "open"} />
      <Dots points={taken} r={11} className="ember" />
      {scene === "price" && (
        <g className="note">
          <path d="M168 20h34l12 14-12 14h-34Z" />
          <circle cx="203" cy="34" r="2.5" />
          <path d="M190 28c-2-3-10-3-10 1 0 5 10 4 10 9 0 4-8 4-10.5 1M185 24v20" />
        </g>
      )}
      {scene === "warning" && (
        <g className="note">
          <path d="M98 66h44v28H98ZM98 67l22 15 22-15" />
        </g>
      )}
    </svg>
  );
}

/* ---- how each open network is wired ---- */

export type NetworkName = "fediverse" | "bluesky" | "nostr" | "farcaster" | "bitsocial";

function ring(count: number, [cx, cy]: Point, width: number, height: number): Point[] {
  return Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2 - Math.PI / 2;
    return [Math.round(cx + Math.cos(angle) * width), Math.round(cy + Math.sin(angle) * height)];
  });
}

function wiring(name: NetworkName): {
  hubs: Point[];
  hubSize: number;
  dots: Point[];
  path: string;
} {
  if (name === "fediverse") {
    const hubs: Point[] = [
      [28, 24],
      [92, 20],
      [62, 56],
    ];
    const leaves: [Point, Point][] = [
      [
        [28, 24],
        [8, 14],
      ],
      [
        [28, 24],
        [10, 38],
      ],
      [
        [28, 24],
        [34, 6],
      ],
      [
        [92, 20],
        [112, 10],
      ],
      [
        [92, 20],
        [111, 34],
      ],
      [
        [92, 20],
        [80, 5],
      ],
      [
        [62, 56],
        [40, 66],
      ],
      [
        [62, 56],
        [86, 66],
      ],
    ];
    const links: [Point, Point][] = [
      [
        [28, 24],
        [92, 20],
      ],
      [
        [92, 20],
        [62, 56],
      ],
      [
        [62, 56],
        [28, 24],
      ],
    ];
    return {
      hubs,
      hubSize: 7,
      dots: leaves.map(([, leaf]) => leaf),
      path: lines([...leaves, ...links]),
    };
  }
  if (name === "bluesky") {
    const hub: Point = [60, 36];
    const dots = ring(10, hub, 50, 29);
    return { hubs: [hub], hubSize: 13, dots, path: lines(dots.map((dot) => [hub, dot])) };
  }
  if (name === "nostr") {
    const hubs: Point[] = [
      [60, 12],
      [60, 36],
      [60, 60],
    ];
    const dots: Point[] = [
      [10, 8],
      [10, 27],
      [10, 45],
      [10, 64],
      [110, 8],
      [110, 27],
      [110, 45],
      [110, 64],
    ];
    const path = lines(
      dots.flatMap((dot) =>
        hubs.filter((hub) => distance(dot, hub) < 58).map((hub): [Point, Point] => [dot, hub]),
      ),
    );
    return { hubs, hubSize: 7, dots, path };
  }
  if (name === "farcaster") {
    const hubs = ring(6, [60, 36], 24, 20);
    const dots = ring(6, [60, 36], 52, 32);
    const links = hubs.flatMap((hub, index) =>
      hubs.slice(index + 1).map((other): [Point, Point] => [hub, other]),
    );
    return {
      hubs,
      hubSize: 5,
      dots,
      path: lines([
        ...links,
        ...hubs.map((hub, index): [Point, Point] => [hub, dots[index] ?? hub]),
      ]),
    };
  }
  const owners = spread(9, [60, 36], 50, 28);
  return { hubs: owners, hubSize: 3, dots: owners, path: lines(mesh(owners, 3)) };
}

export function NetworkDrawing({ name }: { name: NetworkName }) {
  const { hubs, hubSize, dots, path } = wiring(name);
  const own = name === "bitsocial";
  return (
    <svg className="drawing network-drawing" viewBox="0 0 120 72" aria-hidden="true">
      <path d={path} />
      <Dots points={dots} r={own ? 6.5 : 3.5} className="open" />
      <Dots points={hubs} r={hubSize} className="ember" />
    </svg>
  );
}

/* ---- a swarm gaining readers ---- */

export function Swarm({ readers }: { readers: number }) {
  const [host = [110, 70], ...others] = [
    [110, 70] as Point,
    ...spread(readers, [110, 70], 98, 60).filter((point) => distance(point, [110, 70]) > 24),
  ];
  const near = others.toSorted((a, b) => distance(host, a) - distance(host, b)).slice(0, 3);
  return (
    <svg className="drawing" viewBox="0 0 220 140" aria-hidden="true">
      <path d={lines(mesh(others, 3))} />
      <path className="strong" d={lines(near.map((point) => [host, point]))} />
      <Dots points={others} r={4.5} className="open" />
      <Dots points={[host]} r={10} className="ember" />
    </svg>
  );
}

/* ---- Forge as one host among several ---- */

export function ForgeInNetwork() {
  const forge: Point = [214, 150];
  const hosts: Point[] = [
    [96, 74],
    [346, 86],
    [120, 246],
    [330, 232],
  ];
  const readers = spread(38, [220, 160], 206, 146).filter((point) =>
    [forge, ...hosts].every((host) => distance(point, host) > 30),
  );
  const all = [forge, ...hosts, ...readers];
  const links = mesh(all, 3);
  return (
    <svg className="drawing" viewBox="0 0 440 320" aria-hidden="true">
      <path d={lines(links)} />
      <path className="strong" d={lines(links.filter((pair) => pair.includes(forge)))} />
      <Dots points={readers} r={4.5} className="open" />
      <Dots points={hosts} r={11} className="host-node" />
      <circle cx={forge[0]} cy={forge[1]} r="26" className="halo" />
      <Dots points={[forge]} r={14} className="ember" />
    </svg>
  );
}

/* ---- the owner, the computer and the readers ---- */

export function HostingFlow() {
  const readers = spread(11, [418, 120], 72, 78);
  const [first = [350, 120], second = first] = readers
    .toSorted((a, b) => a[0] - b[0])
    .slice(0, 2)
    .toSorted((a, b) => a[1] - b[1]);
  return (
    <svg className="drawing" viewBox="0 0 500 240" aria-hidden="true">
      <path className="permission" d="M118 120H198" />
      <path
        className="strong"
        d={lines([
          [[292, 104], first],
          [[292, 136], second],
        ])}
      />
      <path d={lines(mesh(readers, 3))} />
      <Dots points={readers} r={5.5} className="open" />
      <g className="object">
        <rect x="30" y="42" width="88" height="156" rx="14" />
        <path d="M62 56h24" />
        <circle className="ember" cx="61" cy="120" r="13" />
        <circle className="hole" cx="61" cy="120" r="5" />
        <path className="strong" d="M74 120h27v11M91 120v8" />
      </g>
      <g className="object">
        <rect x="202" y="62" width="90" height="116" rx="10" />
        <path d="M202 100h90M202 139h90M218 81h34M218 120h34M218 159h34" />
        <circle className="ember" cx="274" cy="81" r="4.5" />
        <circle className="ember" cx="274" cy="120" r="4.5" />
        <circle className="ember" cx="274" cy="159" r="4.5" />
      </g>
    </svg>
  );
}
