import type { CSSProperties } from "react";
import { ForgeMark } from "./components/forge-mark";
import { HostingExample } from "./components/hosting-example";
import { Topbar } from "./components/topbar";

type CustomProperties = CSSProperties & Record<`--${string}`, string>;

type Ember = {
  x: string;
  s: string;
  dur: string;
  delay: string;
  drift: string;
};

const embers: Ember[] = [
  { x: "6%", s: "3px", dur: "11s", delay: "0s", drift: "18px" },
  { x: "14%", s: "2px", dur: "14s", delay: "-3s", drift: "-24px" },
  { x: "23%", s: "4px", dur: "9s", delay: "-6s", drift: "30px" },
  { x: "31%", s: "2px", dur: "16s", delay: "-1s", drift: "-14px" },
  { x: "40%", s: "3px", dur: "12s", delay: "-8s", drift: "22px" },
  { x: "48%", s: "2px", dur: "15s", delay: "-4s", drift: "-30px" },
  { x: "56%", s: "3px", dur: "10s", delay: "-9s", drift: "12px" },
  { x: "63%", s: "2px", dur: "17s", delay: "-2s", drift: "-18px" },
  { x: "71%", s: "4px", dur: "11s", delay: "-7s", drift: "26px" },
  { x: "79%", s: "2px", dur: "13s", delay: "-5s", drift: "-22px" },
  { x: "87%", s: "3px", dur: "12s", delay: "-10s", drift: "16px" },
  { x: "94%", s: "2px", dur: "15s", delay: "-1.5s", drift: "-12px" },
];

function emberStyle(ember: Ember): CustomProperties {
  return {
    "--x": ember.x,
    "--s": ember.s,
    "--dur": ember.dur,
    "--delay": ember.delay,
    "--drift": ember.drift,
  };
}

function Atmosphere() {
  return (
    <>
      <div className="furnace-glow" aria-hidden="true" />
      <div className="scanlines" aria-hidden="true" />
      <div className="embers" aria-hidden="true">
        {embers.map((ember) => (
          <span key={`${ember.x}-${ember.delay}`} style={emberStyle(ember)} />
        ))}
      </div>
    </>
  );
}

const imagesUrl = "https://images.bitsocialforge.com";
const boardArchiveUrl = "https://5archive.org";
const communityArchiveUrl = "https://seeditarchive.org";

function Hero() {
  return (
    <section className="hero" aria-labelledby="intro">
      {["left", "right"].map((side) => (
        <svg
          key={side}
          className={`signals ${side}`}
          aria-hidden="true"
          viewBox="0 0 900 520"
          preserveAspectRatio="none"
        >
          <use className="upper" href="/assets/ember-wave.svg#upper" />
          <use className="middle" href="/assets/ember-wave.svg#middle" />
          <use className="lower" href="/assets/ember-wave.svg#lower" />
        </svg>
      ))}
      <div className="wrap">
        <a className="follow-pill outbound" href="https://x.com/bitsocialforge">
          Follow us on X
        </a>
        <h1 id="intro">
          One-click hosting for social media <span>nobody can shut down</span>
        </h1>
        <p className="intro">
          We’re building Forge RPC for Bitsocial, an open network where you can change hosts without
          losing your community. Today we host media and archive discussions for{" "}
          <a href="https://seedit.app">Seedit</a>&nbsp;and&nbsp;
          <a href="https://5chan.app">5chan</a>.
        </p>
        <div className="actions">
          <a className="button" href="#services">
            Explore services <span aria-hidden="true">↓</span>
          </a>
          <a href="#forge-rpc">How it works</a>
        </div>
      </div>
    </section>
  );
}

// 140 squares at 50 communities each: the 7,000 subreddits of the June 2023 blackout.
const protestSquares = Array.from({ length: 140 }, (_, index) => index);

function Why() {
  return (
    <section id="why" className="columns section" aria-labelledby="why-heading">
      <div>
        <p className="label">Why Forge exists</p>
        <h2 id="why-heading">
          People build communities.
          <br />
          Platforms own them.
        </h2>
        <p>
          In June 2023, 7,000 subreddits went dark to protest one pricing decision. Reddit told
          moderators to reopen or be replaced.
        </p>
        <p>
          On Bitsocial there is no company above the moderators. A community belongs to whoever
          holds its key.
        </p>
      </div>
      <figure className="blackout">
        <p className="label">The platform</p>
        <div className="squares" aria-hidden="true">
          {protestSquares.map((square) => (
            <span key={square} />
          ))}
        </div>
        <figcaption>Each square is 50 communities that closed in protest.</figcaption>
      </figure>
    </section>
  );
}

function ForgeRpc() {
  return (
    <section id="forge-rpc" className="columns section" aria-labelledby="hosting-heading">
      <div>
        <p className="label">
          Forge RPC <span>In development</span>
        </p>
        <h2 id="hosting-heading">
          Change hosts.
          <br />
          Keep your community.
        </h2>
        <p>
          On most platforms, moving a forum means asking everyone to sign up again. On Bitsocial,
          your community has its own address. You hold the key that decides who hosts it.
        </p>
        <p>
          Readers help share posts, much like a torrent. One computer still needs to stay online.
          We’re building Forge RPC so you can set up hosting in one click and run your community
          from your phone.
        </p>
        <details>
          <summary>How the keys work</summary>
          <p>
            You’ll receive an anchor key once, to keep offline. Forge won’t store it. The network
            uses that key to identify your community. A separate key, called a minter key, lets
            Forge sign routine updates on your behalf.
          </p>
          <p>
            To switch hosts, you’ll use your anchor key to authorize a new minter key. Forge’s key
            will stop working. You’ll be able to export your settings, content, signed moderation
            logs and ownership history.
          </p>
        </details>
      </div>
      <HostingExample />
    </section>
  );
}

function SignUpPreview() {
  return (
    <section className="columns section preview" aria-labelledby="preview-heading">
      <div>
        <p className="label">
          Forge RPC <span>Preview build</span>
        </p>
        <h2 id="preview-heading">
          Sign up with an email.
          <br />
          Own a community in one step.
        </h2>
        <ol className="steps">
          <li>Forge will run the computer that keeps your community online.</li>
          <li>No wallet, seed phrase or browser extension.</li>
          <li>You’ll keep the key and can leave at any time.</li>
        </ol>
      </div>
      <figure>
        <img
          className="shot"
          src="/assets/forge-rpc-sign-up.webp"
          alt="Sign-up dialog asking for an email, a display name and a password"
          width="1200"
          height="877"
          loading="lazy"
        />
        <figcaption>Signing up in Seedit, from the Forge RPC preview build.</figcaption>
      </figure>
    </section>
  );
}

function Layers() {
  return (
    <section id="layers" className="columns section" aria-labelledby="layers-heading">
      <div>
        <p className="label">Where Forge fits</p>
        <h2 id="layers-heading">
          Three layers.
          <br />
          We run one of them.
        </h2>
        <p>
          Apps like Seedit and 5chan are open source. The Bitsocial network underneath them has no
          owner. Forge is a hosting company on that network: we keep communities online, host media
          and archive discussions.
        </p>
        <p>You can use the apps and the network without us.</p>
      </div>
      <ol className="layers">
        <li>
          <h3>Apps</h3>
          <p>Seedit, 5chan and more. Open source.</p>
        </li>
        <li>
          <h3>Bitsocial network</h3>
          <p>An open protocol. No company owns it.</p>
        </li>
        <li className="forge-layer">
          <h3>Bitsocial Forge</h3>
          <p>Hosting, media and archives.</p>
        </li>
      </ol>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-heading">
      <h2 id="services-heading">Services you can use today</h2>
      <article className="service" id="forge-images">
        <img
          className="shot"
          src="/assets/forge-images.webp"
          alt="Forge Images upload page"
          width="640"
          height="400"
          loading="lazy"
        />
        <div>
          <h3>Forge Images</h3>
          <p className="status">Live</p>
        </div>
        <div>
          <p>
            Share an image, GIF or video for free. Upload from 5chan or directly on Forge Images and
            get a link you can post anywhere. No account required.
          </p>
          <details>
            <summary>Privacy, moderation and file limits</summary>
            <p>
              Files don’t expire. We check uploads before making them public and remove files that
              break our rules or the law. Each app can choose its own upload providers.
            </p>
            <p>
              Remove sensitive metadata before uploading. We strip it from supported images and
              videos where possible, but GIFs, SWFs and files we can’t process safely stay
              unchanged.
            </p>
            <p>
              Upload limits apply to everyone. There are no paid tiers or per-file fees. Donations
              and payments for other Forge services don’t change your access, limits or how we
              handle your files.
            </p>
            <a href={`${imagesUrl}/faq`}>File sizes and upload FAQ</a>
          </details>
        </div>
        <a className="outbound" href={imagesUrl}>
          Upload a file
        </a>
      </article>
      <article className="service">
        <img
          className="shot"
          src="/assets/5archive.webp"
          alt="5archive search results for “session” on the /q/ board"
          width="640"
          height="400"
          loading="lazy"
        />
        <div>
          <h3>5archive</h3>
          <p className="status">Live</p>
        </div>
        <p>
          Find an old 5chan thread by a single word in a reply. Try searching for{" "}
          <a href={`${boardArchiveUrl}/search?q=session&board=q`}>“session” on /q/</a> to see the
          original post alongside the reply.
        </p>
        <a className="outbound" href={`${boardArchiveUrl}/search`}>
          Search threads
        </a>
      </article>
      <article className="service">
        <img
          className="shot"
          src="/assets/seedit-archive.webp"
          alt="Seedit Archive search results for “pancakes”"
          width="640"
          height="400"
          loading="lazy"
        />
        <div>
          <h3>Seedit Archive</h3>
          <p className="status">Live</p>
        </div>
        <p>
          Look up posts and comments from public Seedit communities after they leave the live feed.
          Try <a href={`${communityArchiveUrl}/search?q=pancakes`}>“pancakes”</a> to find the
          “Pancakes or waffles?” discussion.
        </p>
        <a className="outbound" href={`${communityArchiveUrl}/search`}>
          Search posts
        </a>
      </article>
    </section>
  );
}

const networks = [
  { name: "Fediverse", cost: "Instance size", owner: "The instance admin" },
  { name: "Bluesky", cost: "The whole network", owner: "The AppView" },
  { name: "Nostr", cost: "Relay traffic", owner: "Popular relays and apps" },
  { name: "Farcaster", cost: "The whole network", owner: "Validator set and apps" },
  {
    name: "Bitsocial",
    cost: "One small node per owner",
    owner: "Only the owner, for their own community",
  },
];

function Compare() {
  return (
    <section id="compare" className="section" aria-labelledby="compare-heading">
      <p className="label">How Bitsocial differs</p>
      <h2 id="compare-heading">Whoever pays the bill holds the switch</h2>
      <p className="lede">
        On other open networks, someone ends up paying for everyone’s traffic, and that someone can
        turn a community off. On Bitsocial each owner runs one small computer for their own
        community, or lets a host like Forge run it.
      </p>
      <div className="table-scroll" role="region" aria-labelledby="compare-heading" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">Network</th>
              <th scope="col">Cost grows with</th>
              <th scope="col">Who holds the switch</th>
            </tr>
          </thead>
          <tbody>
            {networks.map(({ name, cost, owner }) => (
              <tr key={name}>
                <th scope="row">{name}</th>
                <td>{cost}</td>
                <td>{owner}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

const paths = [
  { value: "run", label: "Run a community" },
  { value: "build", label: "Build an app" },
  { value: "use", label: "Use the apps" },
  { value: "work", label: "Work with us" },
];

function Company() {
  return (
    <section id="forge-role" className="section columns company" aria-labelledby="company-heading">
      <div>
        <h2 id="company-heading">Who’s behind Forge?</h2>
        <p>
          Bitsocial Forge Inc. is a hosting company founded by Tom Casaburi, one of{" "}
          <a href="https://bitsocial.net/about">Bitsocial’s core developers</a>. Our goal is to make
          running a community as easy as starting a group chat.
        </p>
        <p>
          <a href="https://bitsocial.net">Bitsocial</a> itself is an open-source network. No company
          owns it. Anyone can build an app, host a community or compete with us.
        </p>
        <div className="founder">
          <img src="/assets/tom-casaburi.webp" alt="" width="72" height="72" loading="lazy" />
          <div>
            <h3>Tom Casaburi</h3>
            <p>Founder &amp; CEO, Bitsocial Forge</p>
          </div>
        </div>
      </div>
      <div className="involvement">
        <fieldset>
          <legend>What brings you here?</legend>
          <div className="host-options">
            {paths.map(({ value, label }, index) => (
              <label key={value}>
                <input type="radio" name="path" value={value} defaultChecked={index === 0} />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
        <div className="path" data-path="run">
          <h3>Hosting you can leave</h3>
          <p>
            Forge RPC will keep your community online while your own computer is off. You’ll hold
            the key and can move to another host. It’s still in development.
          </p>
          <a className="outbound" href="https://x.com/bitsocialforge">
            Follow the launch
          </a>
        </div>
        <div className="path" data-path="build">
          <h3>Build a social app</h3>
          <p>
            Read the <a href="https://docs.bitsocial.net">Bitsocial docs</a>, explore the{" "}
            <a href="https://github.com/bitsocialnet">source code</a> or add uploads with the{" "}
            <a href="https://github.com/bitsocialforge/forge-images/tree/master/packages/client">
              Forge Images client
            </a>
            .
          </p>
        </div>
        <div className="path" data-path="use">
          <h3>Join a community today</h3>
          <p>
            <a href="https://seedit.app">Seedit</a> and <a href="https://5chan.app">5chan</a> run on
            Bitsocial. Upload media on <a href={imagesUrl}>Forge Images</a> without an account and
            search old discussions in the <a href="#services">archives</a>.
          </p>
        </div>
        <div className="path" data-path="work">
          <h3>Work with us</h3>
          <p>
            See our projects on <a href="https://github.com/bitsocialforge">GitHub</a> or tell us
            what you’d like to build at <a href="mailto:tom@bitsocial.net">tom@bitsocial.net</a>.
          </p>
        </div>
        <h3>Follow our progress</h3>
        <p>
          Get product updates and Forge RPC launch news from{" "}
          <a href="https://x.com/bitsocialforge">@bitsocialforge</a>.
        </p>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-brand">
          <ForgeMark />
          <span>© 2026 Bitsocial Forge Inc.</span>
        </div>
        <nav className="foot-links" aria-label="Footer">
          <a href="#services">Our services</a>
          <a href="https://bitsocial.net" rel="noopener">
            bitsocial.net
          </a>
          <a href="https://docs.bitsocial.net" rel="noopener">
            docs
          </a>
          <a href="https://github.com/bitsocialforge" rel="noopener">
            github
          </a>
          <a href="https://x.com/bitsocialforge" rel="noopener">
            x / twitter
          </a>
        </nav>
        <p className="colophon">
          Forged on the open <b>Bitsocial</b> protocol · no servers · no global bans · keys over
          custody
        </p>
      </div>
    </footer>
  );
}

export function App() {
  return (
    <>
      <Atmosphere />
      <Topbar />
      <main>
        <Hero />
        <div className="wrap">
          <Why />
          <ForgeRpc />
          <SignUpPreview />
          <Layers />
          <Services />
          <Compare />
          <Company />
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
