import { HostingExample } from "../components/hosting-example";
import { LinkRows } from "../components/link-rows";
import { PowerDiagram } from "../components/power-diagram";
import { link, rich, useLanguage } from "../i18n/context";
import { archiveUrls, docsUrl, githubUrl, imagesUrl, xUrl } from "../lib/links";

function Hero() {
  const { t, to } = useLanguage();
  const { hero } = t.home;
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
        <a className="follow-pill outbound" href={xUrl}>
          {hero.follow}
        </a>
        <h1 id="intro">{rich(hero.title, { hot: (words) => <span>{words}</span> })}</h1>
        <p className="intro">
          {rich(hero.intro, {
            seedit: link("https://seedit.app"),
            fivechan: link("https://5chan.app"),
          })}
        </p>
        <div className="actions">
          <a className="button" href="#services">
            {hero.services} <span aria-hidden="true">↓</span>
          </a>
          <a href={to("/rpc")}>{hero.how}</a>
        </div>
      </div>
    </section>
  );
}

function Why() {
  const { t, to } = useLanguage();
  const { why } = t.home;
  return (
    <section id="why" className="columns section" aria-labelledby="why-heading">
      <div>
        <p className="label">{why.label}</p>
        <h2 id="why-heading">{rich(why.title)}</h2>
        <p>{why.reddit}</p>
        <p>{why.bitsocial}</p>
        <a className="more" href={to("/why")}>
          {why.more}
        </a>
      </div>
      <PowerDiagram />
    </section>
  );
}

function ForgeRpc() {
  const { t, to } = useLanguage();
  const { hosting } = t.home;
  return (
    <section id="forge-rpc" className="columns section" aria-labelledby="hosting-heading">
      <div>
        <p className="label">
          Forge RPC <span>{t.status.development}</span>
        </p>
        <h2 id="hosting-heading">{rich(hosting.title)}</h2>
        <p>{hosting.address}</p>
        <p>{hosting.torrent}</p>
        <details>
          <summary>{hosting.keysTitle}</summary>
          <p>{hosting.keys}</p>
          <p>{hosting.switch}</p>
        </details>
        <a className="more" href={to("/rpc")}>
          {hosting.more}
        </a>
      </div>
      <HostingExample />
    </section>
  );
}

function SignUpPreview() {
  const { t } = useLanguage();
  const { preview } = t.home;
  return (
    <section className="columns section preview" aria-labelledby="preview-heading">
      <div>
        <p className="label">
          Forge RPC <span>{t.status.preview}</span>
        </p>
        <h2 id="preview-heading">{rich(preview.title)}</h2>
        <ol className="steps">
          {preview.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
      <figure>
        <img
          className="shot"
          src="/assets/forge-rpc-sign-up.webp"
          alt={preview.alt}
          width="1200"
          height="877"
          loading="lazy"
        />
        <figcaption>{preview.caption}</figcaption>
      </figure>
    </section>
  );
}

function Layers() {
  const { layers } = useLanguage().t.home;
  return (
    <section id="layers" className="columns section" aria-labelledby="layers-heading">
      <div>
        <p className="label">{layers.label}</p>
        <h2 id="layers-heading">{rich(layers.title)}</h2>
        <p>{layers.text}</p>
        <p>{layers.independent}</p>
      </div>
      <ol className="layers">
        <li>
          <h3>{layers.apps.title}</h3>
          <p>{layers.apps.text}</p>
        </li>
        <li>
          <h3>{layers.network.title}</h3>
          <p>{layers.network.text}</p>
        </li>
        <li className="forge-layer">
          <h3>Bitsocial Forge</h3>
          <p>{layers.forge}</p>
        </li>
      </ol>
    </section>
  );
}

function Services() {
  const { t } = useLanguage();
  const { services } = t.home;
  const { images, boards, communities } = services;
  return (
    <section id="services" className="section" aria-labelledby="services-heading">
      <h2 id="services-heading">{services.title}</h2>
      <article className="service" id="forge-images">
        <img
          className="shot"
          src="/assets/forge-images.webp"
          alt={images.alt}
          width="640"
          height="400"
          loading="lazy"
        />
        <div>
          <h3>Forge Images</h3>
          <p className="status">{t.status.live}</p>
        </div>
        <div>
          <p>{images.text}</p>
          <details>
            <summary>{images.detailsTitle}</summary>
            {images.details.map((text) => (
              <p key={text}>{text}</p>
            ))}
            <p>
              <a href={`${imagesUrl}/faq`}>{images.faq}</a>
            </p>
            <p>
              <a href={`${githubUrl}/forge-images/tree/master/packages/client`}>{images.client}</a>
            </p>
          </details>
        </div>
        <a className="outbound" href={imagesUrl}>
          {images.action}
        </a>
      </article>
      <article className="service">
        <img
          className="shot"
          src="/assets/5archive.webp"
          alt={boards.alt}
          width="640"
          height="400"
          loading="lazy"
        />
        <div>
          <h3>5archive</h3>
          <p className="status">{t.status.live}</p>
        </div>
        <p>
          {rich(boards.text, { search: link(`${archiveUrls.boards}/search?q=session&board=q`) })}
        </p>
        <a className="outbound" href={`${archiveUrls.boards}/search`}>
          {boards.action}
        </a>
      </article>
      <article className="service">
        <img
          className="shot"
          src="/assets/seedit-archive.webp"
          alt={communities.alt}
          width="640"
          height="400"
          loading="lazy"
        />
        <div>
          <h3>Seedit Archive</h3>
          <p className="status">{t.status.live}</p>
        </div>
        <p>
          {rich(communities.text, { search: link(`${archiveUrls.communities}/search?q=pancakes`) })}
        </p>
        <a className="outbound" href={`${archiveUrls.communities}/search`}>
          {communities.action}
        </a>
      </article>
    </section>
  );
}

function Company() {
  const { t, to, toBitsocial } = useLanguage();
  const { company, paths } = t.home;
  return (
    <section id="forge-role" className="section columns company" aria-labelledby="company-heading">
      <div>
        <h2 id="company-heading">{company.title}</h2>
        <p>{rich(company.forge, { team: link(toBitsocial("/about")) })}</p>
        <p>{rich(company.bitsocial, { bitsocial: link(toBitsocial()) })}</p>
        <div className="founder">
          <img src="/assets/tom-casaburi.webp" alt="" width="72" height="72" loading="lazy" />
          <div>
            <h3>Tom Casaburi</h3>
            <p>{t.founder.role}</p>
          </div>
        </div>
        <a className="more" href={to("/about")}>
          {company.more}
        </a>
      </div>
      <nav className="involvement" aria-labelledby="paths-heading">
        <h3 id="paths-heading">{paths.title}</h3>
        <LinkRows
          rows={[
            { ...paths.run, href: to("/rpc") },
            { ...paths.build, href: `${docsUrl}/build-your-own-client` },
            { ...paths.use, href: "https://bitsocial.net/projects?category=apps" },
            { ...paths.work, href: to("/about#contact") },
          ]}
        />
      </nav>
    </section>
  );
}

export function Home() {
  return (
    <>
      <Hero />
      <div className="wrap">
        <Why />
        <ForgeRpc />
        <SignUpPreview />
        <Layers />
        <Services />
        <Company />
      </div>
    </>
  );
}
