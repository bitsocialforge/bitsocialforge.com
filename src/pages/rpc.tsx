import { CompareTable } from "../components/compare-table";
import { HostingFlow } from "../components/drawings";
import { Icon } from "../components/icon";
import { Chapter, Facts, PageHead } from "../components/page-parts";
import { link, rich, useLanguage } from "../i18n/context";
import { docsUrl, xUrl } from "../lib/links";

export function Rpc() {
  const { t } = useLanguage();
  const { scene, host, keys, leaving, limits, launch, title, intro } = t.rpc;
  return (
    <div className="wrap">
      <PageHead
        label={
          <>
            Forge RPC <span>{t.status.development}</span>
          </>
        }
        title={title}
        intro={intro}
      >
        <figure className="flow">
          <HostingFlow />
          <figcaption>
            {[scene.you, scene.forge, scene.readers].map((part) => (
              <p key={part.title}>
                <b>{part.title}</b>
                {part.text}
              </p>
            ))}
          </figcaption>
        </figure>
      </PageHead>

      <Chapter id="why-a-host" title={host.title}>
        <p>{host.torrent}</p>
        <p>{rich(host.computer, { hardware: link(`${docsUrl}/hardware-requirements`) })}</p>
        <CompareTable
          labelledBy="why-a-host-heading"
          columns={["", host.self, "Forge RPC"]}
          rows={[host.need, host.uptime, host.key, host.close].map(({ label, self, forge }) => ({
            name: label,
            label,
            cells: [self, forge],
          }))}
        />
      </Chapter>

      <Chapter id="keys" title={keys.title}>
        <p>{keys.intro}</p>
        <ol className="layers">
          <li>
            <Icon name="key" />
            <h3>{keys.anchor.title}</h3>
            <p>{keys.anchor.text}</p>
          </li>
          <li className="forge-layer">
            <Icon name="signature" />
            <h3>{keys.minter.title}</h3>
            <p>{keys.minter.text}</p>
          </li>
          <li>
            <Icon name="community" />
            <h3>{keys.community.title}</h3>
            <p>{keys.community.text}</p>
          </li>
        </ol>
        <p>
          {rich(keys.replace, {
            spec: link(
              "https://github.com/pkcprotocol/pkc-js/blob/master/docs/protocol/delegated-ipns.md",
            ),
          })}
        </p>
      </Chapter>

      <Chapter id="leaving" title={leaving.title}>
        <ol className="steps">
          {leaving.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>{leaving.note}</p>
      </Chapter>

      <Chapter id="limits" title={limits.title}>
        <Facts
          items={[
            { icon: "key", ...limits.anchor },
            { icon: "archive", ...limits.posts },
            { icon: "clock", ...limits.time },
          ]}
        />
      </Chapter>

      <Chapter id="status" title={launch.title}>
        <p>{launch.text}</p>
        <figure className="wide-shot">
          <img
            className="shot"
            src="/assets/forge-rpc-sign-up.webp"
            alt={t.home.preview.alt}
            width="1200"
            height="877"
            loading="lazy"
          />
          <figcaption>{t.home.preview.caption}</figcaption>
        </figure>
        <a className="more outbound" href={xUrl}>
          {launch.follow}
        </a>
      </Chapter>
    </div>
  );
}
