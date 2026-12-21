import { useState } from "react";

// A fixed illustration, with two possible hosts in the same network of readers.
const readers = [
  [32, 114],
  [82, 34],
  [153, 68],
  [249, 29],
  [325, 62],
  [436, 31],
  [518, 87],
  [100, 151],
  [271, 135],
  [463, 150],
  [36, 233],
  [147, 220],
  [229, 260],
  [306, 209],
  [411, 253],
  [516, 220],
];

export function HostingExample() {
  const [selfHosted, setSelfHosted] = useState(false);
  return (
    <figure className="example">
      <svg viewBox="0 0 550 294" aria-hidden="true">
        <g className="mesh">
          <path d="M32 114 82 34 153 68 249 29 325 62 436 31 518 87 463 150 516 220 411 253 306 209 229 260 147 220 36 233Z" />
          <path d="M32 114 100 151 82 34 M100 151 153 68 271 135 249 29 M271 135 325 62 463 150 436 31 M36 233 100 151 147 220 306 209 271 135 229 260 M306 209 463 150 411 253 M516 220 518 87" />
          <path
            className={selfHosted ? "" : "active"}
            d="M100 151 188 154 153 68 M271 135 188 154 147 220 M188 154 229 260"
          />
          <path
            className={selfHosted ? "active" : ""}
            d="M271 135 368 144 325 62 M463 150 368 144 411 253 M306 209 368 144"
          />
        </g>
        {readers.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="5" />
        ))}
        <circle cx="188" cy="154" r="5" />
        <circle cx="368" cy="144" r="5" />
        <g className={selfHosted ? "host self-hosted" : "host"}>
          <circle r="20" className="ring" />
          <circle r="11" />
          <text y="-34" textAnchor="middle">
            s/gaming
          </text>
        </g>
      </svg>
      <figcaption>
        <fieldset>
          <legend>Try switching hosts in this example</legend>
          <div className="host-options">
            <label>
              <input
                type="radio"
                name="host"
                checked={!selfHosted}
                onChange={() => setSelfHosted(false)}
              />
              Forge RPC
            </label>
            <label>
              <input
                type="radio"
                name="host"
                checked={selfHosted}
                onChange={() => setSelfHosted(true)}
              />
              Your computer
            </label>
          </div>
        </fieldset>
        <p aria-live="polite">
          {selfHosted
            ? "You host s/gaming. The address stays the same."
            : "Forge hosts s/gaming. You keep the key."}
        </p>
      </figcaption>
    </figure>
  );
}
