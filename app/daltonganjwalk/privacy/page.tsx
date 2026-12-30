import type { Metadata } from "next";
import Link from "next/link";
import { ThemeToggle } from "@/components/ThemeToggle";
import { daltonganjwalk } from "@/content/daltonganjwalk";
import { contact, profile } from "@/content/site";
import "./privacy.css";

const title = "Daltonganj Walk privacy policy";
const description = "Daltonganj Walk is an offline game. It doesn’t collect or send your data.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: daltonganjwalk.privacyPath },
  openGraph: { type: "website", url: daltonganjwalk.privacyPath, siteName: "Daltonganj Walk", title, description },
  twitter: { card: "summary", title, description },
};

// Keep in step with the game: its Android permissions, and what its save holds.
export default function Privacy() {
  const mail = <a href={`mailto:${contact.email}?subject=Daltonganj%20Walk%20privacy`}>{contact.email}</a>;
  return (
    <div className="wrap dw-policy">
      <div className="topbar">
        <Link href="/">
          {profile.firstName} {profile.lastName}
        </Link>
        <ThemeToggle />
      </div>
      <main>
        <h1>Privacy policy</h1>
        <p className="dw-date">
          This policy covers Daltonganj Walk for Android, listed on Google Play as “GTE Daltonganj”
          (com.harsh.gtedaltonganj). Effective {daltonganjwalk.policyDate}.
        </p>

        <p className="dw-short">
          <b>In short:</b> Daltonganj Walk is a single-player game that works offline. It doesn’t collect your data or
          send it to me or anyone else. Your progress is saved on your phone.
        </p>

        <h2>Who this is from</h2>
        <p>
          Daltonganj Walk is made by {profile.firstName} {profile.lastName}, an independent developer in India. For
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
    </div>
  );
}
