import type { Metadata } from "next";
import { Over } from "@/components/desicrics/Over";
import { Phone } from "@/components/desicrics/Phone";
import { Shell } from "@/components/desicrics/Shell";
import { desicrics } from "@/content/desicrics";
import "./desicrics.css";

const title = "DesiCrics: score every ball of your local cricket";
const share = { url: "/desicrics/share.jpg", width: 1200, height: 630, alt: "DesiCrics on a phone, scoring a match ball by ball" };

export const metadata: Metadata = {
  title,
  description: desicrics.description,
  keywords: ["DesiCrics", "cricket scoring app", "gully cricket", "local cricket", "cricket tournament", "Android"],
  alternates: { canonical: desicrics.path },
  icons: { icon: "/desicrics/icon.svg", apple: "/desicrics/icon.png" },
  openGraph: { type: "website", url: desicrics.path, siteName: "DesiCrics", title, description: desicrics.description, images: [share] },
  twitter: { card: "summary_large_image", title, description: desicrics.description, images: [share.url] },
};

export default function DesiCrics() {
  return (
    <Shell className="dc-home">
      <main>
        <section className="dc-hero">
          <div className="dc-hero-in">
            <div className="dc-hero-text">
              <h1>Score every ball. Let everyone follow.</h1>
              <p>{desicrics.description}</p>
              <Over />
              <a className="dc-button" href={desicrics.repo} target="_blank" rel="noopener noreferrer">
                See the code on GitHub
              </a>
              <p className="dc-note">
                It isn’t on Google Play yet, but you can <a href={desicrics.apk}>download it for Android (APK)</a>.
              </p>
            </div>
            <Phone
              first
              src="/desicrics/scoring.webp"
              alt="Scoring a match in DesiCrics: Kothrud Kings are 22 for 0, with the two batters, the bowler, and large keys for runs, extras and OUT"
            />
          </div>
        </section>

        <section className="dc-part dc-steps" aria-label="How DesiCrics works">
          {desicrics.steps.map((s) => (
            <div key={s.name}>
              <h2>{s.name}</h2>
              <p>{s.text}</p>
            </div>
          ))}
        </section>

        <section className="dc-part dc-row">
          <div>
            <h2>Run the whole tournament</h2>
            <p>Set up a league, a knockout or groups. DesiCrics makes the fixtures and keeps the table, net run rate included.</p>
            <p>Teams and players can enter from their own phones, and each result moves the tournament on.</p>
          </div>
          <Phone
            src="/desicrics/table.webp"
            alt="A finished league in DesiCrics, with its champions and a points table showing wins, losses, points and net run rate"
          />
        </section>

        <section className="dc-part dc-row dc-flip">
          <div>
            <h2>A career for every player</h2>
            <p>Runs, average, strike rate, wickets and catches, by season and by match length, with a chart of recent form.</p>
            <p>Compare two players side by side, or see who leads in your city and among your friends.</p>
          </div>
          <Phone
            src="/desicrics/player.webp"
            alt="A player’s page in DesiCrics, with matches, wins, a chart of runs in the last ten matches, and batting figures"
          />
        </section>

        <section className="dc-part dc-auction">
          <h2>Hold a player auction</h2>
          <p>Give each team a purse and sell players one at a time: on one big screen in a hall, or online with owners bidding from their phones.</p>
          {/* eslint-disable-next-line @next/next/no-img-element -- already sized and compressed */}
          <img
            src="/desicrics/auction.webp"
            alt="An auction on a big screen: the player up now, the current bid, the four teams with what they have left, and the latest sales"
            width={2080}
            height={959}
            loading="lazy"
          />
        </section>

        <div className="dc-part dc-end">
          <section>
            <h2>Good to know</h2>
            <p>
              Matches are public. Anyone can see players’ names, photos, cities and stats, so add someone only if they’re
              happy to be added.
            </p>
            <p>
              Scoring needs an account and an internet connection. The{" "}
              <a href={desicrics.privacy} target="_blank" rel="noopener noreferrer">privacy policy</a> says what is kept and who can see it.
            </p>
          </section>
          <section>
            <h2>Credits</h2>
            <dl>
              {desicrics.credits.map((c) => (
                <div key={c.what}>
                  <dt>{c.what}</dt>
                  <dd>
                    {c.who.map((w) => (
                      <a key={w.name} href={w.href} target="_blank" rel="noopener noreferrer">
                        {w.name}
                      </a>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
            <p className="dc-small">The players, teams and scores in these pictures are made up.</p>
          </section>
        </div>
      </main>
    </Shell>
  );
}
