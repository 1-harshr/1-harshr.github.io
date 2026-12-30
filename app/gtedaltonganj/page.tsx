import type { Metadata } from "next";
import Link from "next/link";
import { mukta } from "@/components/gtedaltonganj/font";
import { Short } from "@/components/gtedaltonganj/Short";
import { LoopVideo } from "@/components/peakbud/LoopVideo";
import { PlayStoreIcon } from "@/components/peakbud/icons";
import { gtedaltonganj as game } from "@/content/gtedaltonganj";
import { profile } from "@/content/site";
import "./gtedaltonganj.css";

const title = "GTE Daltonganj: an open-world game set in Daltonganj";
const share = { url: "/gtedaltonganj/share.jpg", width: 1200, height: 630, alt: "GTE Daltonganj, over the town’s rooftops at sunset" };
const external = { target: "_blank", rel: "noopener noreferrer" };

export const metadata: Metadata = {
  title,
  description: game.description,
  keywords: ["GTE Daltonganj", "Daltonganj game", "Daltonganj", "Medininagar", "Palamu", "Jharkhand", "open-world Android game", "Indian game"],
  alternates: { canonical: game.path },
  icons: { icon: "/gtedaltonganj/icon.png", apple: "/gtedaltonganj/icon.png" },
  openGraph: { type: "website", url: game.path, siteName: "GTE Daltonganj", title, description: game.description, images: [share] },
  twitter: { card: "summary_large_image", title, description: game.description, images: [share.url] },
};

export default function GteDaltonganj() {
  const pic = (name: string) => `/gtedaltonganj/${name}.webp`;
  return (
    <div className={`gd ${mukta.variable}`}>
      <main>
        <section className="gd-hero">
          <LoopVideo
            src="/gtedaltonganj/day.mp4"
            poster={pic("day")}
            label="Scenes from the game: the river at sunrise, an auto ride, cycling past shops, running in the rain, and a night drive"
          />
          <div className="gd-hero-in">
            <h1>
              {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
              <img src={pic("wordmark")} alt="GTE Daltonganj" width={1051} height={508} fetchPriority="high" />
            </h1>
            <p className="gd-hi" lang="hi">
              अपना शहर, अपना गेम
            </p>
            <p>Walk, cycle and drive an auto through the streets of Daltonganj, Jharkhand.</p>
            <div className="gd-act">
              <a className="gd-button" href={game.play} {...external}>
                <PlayStoreIcon />
                Get it on Google Play
              </a>
              <a className="gd-button gd-second" href="#video">
                Watch the video
              </a>
            </div>
            <p className="gd-test">
              Testing the game?{" "}
              <a href={game.join.group} {...external}>
                Join the group
              </a>
              , then{" "}
              <a href={game.join.optIn} {...external}>
                become a tester
              </a>
              .
            </p>
          </div>
        </section>

        <section className="gd-part gd-watch" id="video">
          <Short id={game.short} cover={pic("short")} title="GTE Daltonganj: apna shehar, apna game" />
          <div>
            <h2>A day in town, in 37 seconds</h2>
            <p>From sunrise on the Koyal to an auto ride after dark. Everything in it was recorded inside the game.</p>
            <p>
              There’s also a{" "}
              <a href={game.trailer} {...external}>
                longer cinematic trailer
              </a>{" "}
              on YouTube.
            </p>
            <p className="gd-small">Song: “Babuaan” by Pawan Singh and Shilpi Raj. All rights belong to its owners.</p>
          </div>
        </section>

        <section className="gd-part">
          <h2>Places you’ll know</h2>
          <p>The town’s landmarks, rebuilt for the game. More than 700 places are marked on its map.</p>
          <ul className="gd-places">
            {game.places.map((p) => (
              <li key={p.src}>
                {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
                <img src={pic(p.src)} alt={p.alt} width={1280} height={720} loading="lazy" />
                <h3 className="gd-sign">
                  <span lang="hi">{p.hi}</span>
                  <span>{p.en}</span>
                </h3>
              </li>
            ))}
          </ul>
        </section>

        <section className="gd-part gd-play">
          <h2>What you can do</h2>
          <div className="gd-things">
            {game.things.map((t) => (
              <div key={t.name}>
                <h3>{t.name}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
          <div className="gd-screens">
            {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
            <img src={pic("play-drive")} alt="Driving a yellow auto past shops, with the steering controls and a small map on screen" width={1440} height={810} loading="lazy" />
            {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
            <img src={pic("play-map")} alt="The game’s town map, showing streets, Kachahri Chowk, the bus stand and Vishnu Mandir" width={1440} height={810} loading="lazy" />
          </div>
        </section>

        <section className="gd-end">
          {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
          <img src={pic("night")} alt="" width={1280} height={720} loading="lazy" />
          <div>
            <h2>Made for your phone</h2>
            <p>The game works offline. It has no ads, no account and nothing to buy.</p>
            <a className="gd-button" href={game.play} {...external}>
              <PlayStoreIcon />
              Get it on Google Play
            </a>
            <h3>Try new versions first</h3>
            <p>
              <a href={game.join.group} {...external}>
                Join the testers’ group
              </a>
              , then{" "}
              <a href={game.join.optIn} {...external}>
                become a tester on Google Play
              </a>{" "}
              with the same Google account.
            </p>
            <p className="gd-small">
              This is an unofficial fan project, not connected with any shop, organisation or authority shown in it. Many buildings, shop names,
              characters and stories are invented. Map data ©{" "}
              <a href="https://www.openstreetmap.org/copyright" {...external}>
                OpenStreetMap contributors
              </a>
              .
            </p>
            <nav aria-label="More">
              <Link href={game.privacyPath}>Privacy policy</Link>
              <Link href="/">
                Made by {profile.firstName} {profile.lastName}
              </Link>
            </nav>
          </div>
        </section>
      </main>
    </div>
  );
}
