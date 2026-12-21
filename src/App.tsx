import { Analytics } from "@vercel/analytics/react";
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

const products = [
  { name: "Forge RPC", image: "forge-rpc", href: "#forge-rpc", preview: true },
  { name: "Forge Images", image: "forge-images", href: imagesUrl },
  { name: "5archive", image: "5archive", href: boardArchiveUrl },
  { name: "Seedit Archive", image: "seedit-archive", href: communityArchiveUrl },
];

function Hero() {
  return (
    <section className="hero columns" aria-labelledby="intro">
      <div>
        <h1 id="intro">
          One-click hosting for social media <span>nobody can shut down</span>
        </h1>
        <p className="intro">
          We’re building Forge RPC for Bitsocial, an open network where you can change hosts without
          losing your community. Today we host media and archive discussions for{" "}
          <a href="https://seedit.app">Seedit</a> and <a href="https://5chan.app">5chan</a>.
        </p>
        <div className="actions">
          <a className="button" href="#services">
            Explore services <span aria-hidden="true">↓</span>
          </a>
          <a href="#forge-rpc">How it works</a>
        </div>
      </div>
      <ul className="showcase" aria-label="Forge products" role="list">
        {products.map(({ name, image, href, preview }) => (
          <li key={image}>
            <a href={href}>
              <img
                className={`shot-${image}`}
                src={`/assets/${image}.webp`}
                alt={preview ? "Sign-up in Seedit" : ""}
              />
              <span className="caption">
                {name}
                <span className={preview ? "preview" : "live"}>{preview ? "Preview" : "Live"}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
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

function Services() {
  return (
    <section id="services" className="section" aria-labelledby="services-heading">
      <h2 id="services-heading">Services you can use today</h2>
      <article className="service" id="forge-images">
        <h3>Forge Images</h3>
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
        <h3>5archive</h3>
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
        <h3>Seedit Archive</h3>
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
        <h3>Build a social app</h3>
        <p>
          Read the <a href="https://docs.bitsocial.net">Bitsocial docs</a>, explore the{" "}
          <a href="https://github.com/bitsocialnet">source code</a> or add uploads with the{" "}
          <a href="https://github.com/bitsocialforge/forge-images/tree/master/packages/client">
            Forge Images client
          </a>
          .
        </p>
        <h3>Work with us</h3>
        <p>
          See our projects on <a href="https://github.com/bitsocialforge">GitHub</a> or tell us what
          you’d like to build at <a href="mailto:tom@bitsocial.net">tom@bitsocial.net</a>.
        </p>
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
      <main className="wrap">
        <Hero />
        <ForgeRpc />
        <Services />
        <Company />
      </main>
      <SiteFooter />
      <Analytics />
    </>
  );
}
