import { ForgeInNetwork } from "../components/drawings";
import { LinkRows } from "../components/link-rows";
import { Chapter, Facts, PageHead } from "../components/page-parts";
import { link, rich, useLanguage } from "../i18n/context";
import { archiveUrls, contactEmail, githubUrl, imagesUrl, xUrl } from "../lib/links";

export function About() {
  const { t, to, toBitsocial } = useLanguage();
  const { about, status } = t;
  const services = [
    {
      name: "Forge RPC",
      status: status.development,
      href: to("/rpc"),
      image: "forge-rpc-sign-up",
      text: about.services.rpc,
    },
    {
      name: "Forge Images",
      status: status.live,
      href: imagesUrl,
      image: "forge-images",
      text: about.services.images,
    },
    {
      name: "5archive",
      status: status.live,
      href: archiveUrls.boards,
      image: "5archive",
      text: about.services.boards,
    },
    {
      name: "Seedit Archive",
      status: status.live,
      href: archiveUrls.communities,
      image: "seedit-archive",
      text: about.services.communities,
    },
  ];
  return (
    <div className="wrap">
      <PageHead title={about.title} intro={rich(about.intro, { bitsocial: link(toBitsocial()) })}>
        <figure className="forge-in-network">
          <ForgeInNetwork />
          <figcaption>
            <span className="forge-key">Forge</span>
            <span className="host-key">{about.scene.hosts}</span>
            <span className="reader-key">{about.scene.readers}</span>
          </figcaption>
        </figure>
      </PageHead>

      <Chapter id="founder" title={about.founder.title}>
        <div className="founder large">
          <img src="/assets/tom-casaburi.webp" alt="" width="300" height="300" />
          <div>
            <h3>Tom Casaburi</h3>
            <p>{t.founder.role}</p>
            <p className="bio">{rich(about.founder.text, { team: link(toBitsocial("/about")) })}</p>
          </div>
        </div>
      </Chapter>

      <Chapter id="services" title={about.services.title}>
        <ul className="operated">
          {services.map(({ name, status: state, href, image, text }) => (
            <li key={name}>
              <img
                className="shot"
                src={`/assets/${image}.webp`}
                alt=""
                width="640"
                height="400"
                loading="lazy"
              />
              <div>
                <h3>
                  <a href={href}>{name}</a>
                </h3>
                <p className={state === status.live ? "status" : "status pending"}>{state}</p>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </Chapter>

      <Chapter id="commitments" title={about.commitments.title}>
        <Facts
          items={[
            {
              icon: "key",
              title: about.commitments.key.title,
              text: rich(about.commitments.key.text, { leaving: link(to("/rpc#leaving")) }),
            },
            { icon: "image", ...about.commitments.free },
            { icon: "separate", ...about.commitments.separate },
          ]}
        />
      </Chapter>

      <Chapter id="contact" title={about.contact.title}>
        <LinkRows
          rows={[
            {
              title: contactEmail,
              text: about.contact.email,
              href: `mailto:${contactEmail}`,
              icon: "mail",
            },
            { title: "GitHub", text: about.contact.github, href: githubUrl, icon: "code" },
            { title: "@bitsocialforge", text: about.contact.x, href: xUrl, icon: "megaphone" },
          ]}
        />
      </Chapter>
    </div>
  );
}
