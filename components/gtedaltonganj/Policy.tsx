import type { Metadata } from "next";
import Link from "next/link";
import { gtedaltonganj as game } from "@/content/gtedaltonganj";
import { contact, profile } from "@/content/site";
import { mukta } from "./font";
import "@/app/gtedaltonganj/gtedaltonganj.css";

const title = "GTE Daltonganj privacy policy";
const description = "GTE Daltonganj is an offline game. It doesn’t collect or send your data.";

export const policyMetadata: Metadata = {
  title,
  description,
  alternates: { canonical: game.privacyPath },
  icons: { icon: "/gtedaltonganj/icon.png", apple: "/gtedaltonganj/icon.png" },
  openGraph: { type: "website", url: game.privacyPath, siteName: "GTE Daltonganj", title, description },
  twitter: { card: "summary", title, description },
};

/** Shown at both of the policy's addresses. Keep in step with the game: its Android permissions, and what its save holds. */
export function Policy() {
  const mail = <a href={`mailto:${contact.email}?subject=GTE%20Daltonganj%20privacy`}>{contact.email}</a>;
  return (
    <div className={`gd ${mukta.variable}`}>
      <header className="gd-top">
        <Link href={game.path}>
          {/* eslint-disable-next-line @next/next/no-img-element -- a small icon, nothing to optimize */}
          <img src="/gtedaltonganj/icon.png" alt="" width={192} height={192} />
          GTE Daltonganj
        </Link>
      </header>
      <main className="gd-policy">
        <h1 className="gd-sign">
          <span lang="hi">गोपनीयता नीति</span>
          <span>Privacy policy</span>
        </h1>
        <p className="gd-date">
          This policy covers GTE Daltonganj for Android (com.harsh.gtedaltonganj), earlier called “Daltonganj Walk”.
          Effective {game.policyDate}.
        </p>

        <p className="gd-brief">
          <b>In short:</b> GTE Daltonganj is a single-player game that works offline. It doesn’t collect your data or
          send it to me or anyone else. Your progress is saved on your phone.
        </p>

        <h2>Who this is from</h2>
        <p>
          GTE Daltonganj is made by {profile.firstName} {profile.lastName}, an independent developer in India. For
          anything about privacy, write to {mail}.
        </p>

        <h2>What the game doesn’t do</h2>
        <ul>
          <li>It has no accounts, ads, analytics, crash reporting or in-app purchases.</li>
          <li>It doesn’t ask Android for internet access, so it can’t send data over the internet itself.</li>
          <li>It doesn’t ask for your location, camera, microphone, contacts, photos or files.</li>
        </ul>
        <p>The town in the game is part of the app. It doesn’t use where you really are.</p>

        <h2>What is saved on your phone</h2>
        <p>
          The game saves your progress, such as game money, finished jobs, places visited, time played and where you are
          in the game’s town, along with your settings. I can’t see any of it.
        </p>

        <h2>Android backup</h2>
        <p>
          If backup is on in your phone’s settings, Android may include this save in your own Google backup, or copy it
          when you move to a new phone. Google or your phone’s maker handles that, not the game, and I have no access to
          it. You can turn backup off in your phone’s settings.
        </p>

        <h2>Deleting it</h2>
        <p>
          Uninstalling the game, or clearing its storage in Android’s settings, deletes the save from your phone. A copy in
          your Google backup is managed from your Google account.
        </p>

        <h2>Google Play</h2>
        <p>
          If you get the game from Google Play, Google collects its own information about downloads, reviews and how apps
          run, under{" "}
          <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">
            Google’s privacy policy
          </a>
          . Google may show me some of it, such as install numbers, crash reports and any review you post.
        </p>

        <h2>Children</h2>
        <p>The game doesn’t collect personal data from anyone, including children.</p>

        <h2>Changes</h2>
        <p>If the game starts using data differently, this page will change and so will the date at the top.</p>
      </main>
      <footer className="gd-foot">
        <Link href={game.path}>About the game</Link>
        <Link href="/">
          Made by {profile.firstName} {profile.lastName}
        </Link>
      </footer>
    </div>
  );
}
