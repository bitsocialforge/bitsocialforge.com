# DESIGN.md

## Aesthetic Direction

Amber-phosphor terminal meets blacksmith forge. A near-black, warm-tinted
surface lit from below by furnace glow, with warm white monospace body text.
Committed color strategy: orange carries the accents, drawings and glow, and
text stays warm white so the orange stands out; there are no cool tones
anywhere.

## Color (CSS variables in styles.css)

- `--bg: #050302` — near-black, warm tinted (never pure #000)
- `--bg-raised: #0d0704` — raised panels
- `--ember: #ff6a00` — primary accent: the hot line of each page title, labels, links, logo, markers
- `--ember-hot: #ffa14d` — hover states, inline code, highlights
- `--title: #fff5ea` — page titles
- `--heading: #ffeddb` — section and card titles, bold words, navigation
- `--sub: #e6d5c4` — the line under a page title
- `--text: #d8c7b6` — body copy
- `--text-dim: #a89482` — labels, secondary text
- `--white-hot: #ffd9ad` / `--drawn-dim: #a06b3f` — drawings and rules only, never text
- `--line: rgba(255,106,0,.22)` / `--line-dim: rgba(255,106,0,.12)` — borders

Heat metaphor governs intensity: hotter = brighter = more important
(dim → text → heading → title). Ember marks what matters most in a line.

## Typography

- Display: Exo, sentence case, tight leading — headings, buttons, navigation.
- Body: Spline Sans Mono — everything else.
- Both self-hosted in `fonts/`. Never add remote fonts. Spline Sans Mono only
  covers Western European letters, so other languages use a system face, set
  per language at the top of `styles.css`.
- Body max width ~65ch. Hierarchy via scale and heat, not new fonts.

## Signature Elements

- Logo: seven solid ember nodes joined by 30° connectors, with no container
  shape. Inline SVG in header/footer, standalone in `public/assets/`.
- Drawings (`src/components/drawings.tsx`): flat vector scenes built from the
  same switches, lamps and wires. Ember marks whoever is in control; pale dots
  are communities and readers. Icons share one 24px grid and one stroke.
- Language panel: the bitsocial.net selector in ember colors.
- Heat-rule dividers: horizontal 1px gradient (dark red → ember → white-hot
  center), like heated steel.
- Rising ember particles: fixed-position CSS animation, subtle, stops after
  about 30 seconds and starts again when the visitor returns to the page.
  Disabled under `prefers-reduced-motion` and when the browser offers no fast
  WebGL. Firefox offers it even without hardware acceleration.
- Scanline overlay + furnace glow at viewport bottom: atmosphere, kept faint.
- Terminal window with prompt lines and blinking block cursor.
- Timeline markers: hollow circles echoing the logo nodes; the active phase is
  filled and glowing.

## Motion

- CSS-only. Blink (steps), ember rise (linear), staggered terminal line
  reveals (animation-delay). Ease-out for hover transitions.
- Everything decorative is `aria-hidden` and gated by `prefers-reduced-motion`.

## Layout

- Single column, max-width 1060px, generous vertical rhythm (~96px sections).
- Section headers: display heading + optional status badge. No index numbers:
  the sections are not a sequence.
- Mobile (≤760px): single column, nav links hidden, grid collapses.

## Hard Rules

- Black background, warm white type, orange accents. No orange body text, no cool colors, no white surfaces.
- Keep the app static and self-contained: no external assets, CDNs, new trackers, backend runtime, authentication, or data-submitting forms. Existing Vercel analytics is the only approved deployment telemetry.
- React components should stay typed with TypeScript and preserve the semantic structure of the page.
- Never draw the logo hollow or put it inside a shape.
