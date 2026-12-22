import { CompareTable } from "../components/compare-table";
import {
  NetworkDrawing,
  ProtestScene,
  Swarm,
  type NetworkName,
  type Scene,
} from "../components/drawings";
import { Chapter, Facts, PageHead } from "../components/page-parts";
import { Switchboard } from "../components/switchboard";
import { link, rich, useLanguage } from "../i18n/context";
import { docsUrl } from "../lib/links";

const events: { scene: Scene; date: string; source?: string }[] = [
  { scene: "price", date: "2023-04-18" },
  { scene: "dark", date: "2023-06-12" },
  {
    scene: "warning",
    date: "2023-06-16",
    source:
      "https://www.theverge.com/2023/6/16/23763538/reddit-blackout-api-protest-mod-replacement-threat",
  },
  {
    scene: "taken",
    date: "2023-07",
    source:
      "https://www.theverge.com/2023/7/20/23802370/reddit-over-reopens-subreddit-protest-male-fashion-advice",
  },
];

const networks: { key: NetworkName; name: string; docs?: string }[] = [
  { key: "fediverse", name: "Fediverse", docs: "activitypub" },
  { key: "bluesky", name: "Bluesky", docs: "bluesky" },
  { key: "nostr", name: "Nostr", docs: "nostr" },
  { key: "farcaster", name: "Farcaster", docs: "farcaster" },
  { key: "bitsocial", name: "Bitsocial" },
];

export function Why() {
  const { lang, t, to } = useLanguage();
  const { why } = t;
  const day = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, {
    calendar: "gregory",
    numberingSystem: "latn",
    timeZone: "UTC",
    dateStyle: "long",
  });
  const month = new Intl.DateTimeFormat(lang === "en" ? "en-GB" : lang, {
    calendar: "gregory",
    numberingSystem: "latn",
    timeZone: "UTC",
    month: "long",
    year: "numeric",
  });
  return (
    <div className="wrap">
      <PageHead title={why.title} intro={why.intro}>
        <Switchboard control="company" />
      </PageHead>

      <Chapter id="reddit" title={why.reddit.title} wide>
        <ol className="story">
          {events.map(({ scene, date, source }) => (
            <li key={date}>
              <ProtestScene scene={scene} />
              <h3>
                <time dateTime={date}>
                  {(date.length > 7 ? day : month).format(new Date(date))}
                </time>
              </h3>
              <p>{rich(why.reddit[scene], source ? { source: link(source) } : {})}</p>
            </li>
          ))}
        </ol>
        <p>
          {rich(why.reddit.note, {
            history: link("https://en.wikipedia.org/wiki/Reddit_API_controversy"),
          })}
        </p>
      </Chapter>

      <Chapter id="networks" title={why.networks.title} wide>
        <p>{why.networks.text}</p>
        <CompareTable
          labelledBy="networks-heading"
          columns={[why.networks.network, why.networks.cost, why.networks.holder]}
          rows={networks.map(({ key, name, docs }) => ({
            name,
            label: (
              <>
                <NetworkDrawing name={key} />
                {docs ? <a href={`${docsUrl}/comparisons/${docs}`}>{name}</a> : name}
              </>
            ),
            cells: [why.networks[key].cost, why.networks[key].holder],
            ours: !docs,
          }))}
        />
        <p className="legend">{why.networks.legend}</p>
      </Chapter>

      <Chapter id="bitsocial" title={why.bitsocial.title}>
        <p>{rich(why.bitsocial.owners, { moderation: link(`${docsUrl}/local-moderation`) })}</p>
        <Switchboard control="owners" />
        <p>{why.bitsocial.readers}</p>
        <figure className="swarm">
          <div>
            {[8, 18, 40].map((readers) => (
              <Swarm key={readers} readers={readers} />
            ))}
          </div>
          <figcaption>{why.bitsocial.swarm}</figcaption>
        </figure>
      </Chapter>

      <Chapter id="forge" title={why.forge.title}>
        <p>{why.forge.text}</p>
        <Facts
          items={[
            {
              icon: "key",
              title: why.forge.key.title,
              text: rich(why.forge.key.text, { keys: link(to("/rpc#keys")) }),
            },
            { icon: "home", ...why.forge.self },
            { icon: "compete", ...why.forge.compete },
            { icon: "survive", ...why.forge.network },
          ]}
        />
      </Chapter>
    </div>
  );
}
