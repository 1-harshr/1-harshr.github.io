import type { Metadata } from "next";
import { Shell } from "@/components/desicrics/Shell";
import { desicrics } from "@/content/desicrics";
import { contact, profile } from "@/content/site";
import "../desicrics.css";

const title = "DesiCrics privacy policy";
const description = "What DesiCrics keeps about you, who can see it, who else handles it, and how to delete it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: desicrics.privacyPath },
  icons: { icon: "/desicrics/icon.svg", apple: "/desicrics/icon.png" },
  openGraph: { type: "website", url: desicrics.privacyPath, siteName: "DesiCrics", title, description },
  twitter: { card: "summary", title, description },
};

// Who can see what. Keep in step with the server's public and signed-in routes.
const seen = [
  {
    what: "Players’ names, photos, cities, playing roles, teams, matches, stats and number of followers",
    who: "Anyone, even without an account",
  },
  {
    what: "Matches, scorecards, teams and their logos, and tournaments with their organisers’ names",
    who: "Anyone, even without an account",
  },
  {
    what: "“Looking for” posts, tournament entries, player auctions, and directory entries with any phone number in them",
    who: "Anyone signed in to DesiCrics",
  },
  {
    what: "Your reply to a “Looking for” post, with your name and the mobile number you send",
    who: "Whoever posted it, and that team’s admins if it was posted for a team",
  },
  {
    what: "Your email, the mobile number on your profile, your batting and bowling style, who you follow or block, reports you send, your notifications, and messages to support",
    who: "Not shown to other users. I can see them, because I run the server.",
  },
];

// Other companies that handle the data. Keep in step with the app's libraries and the server's hosting.
const services = [
  {
    when: "Signing in",
    who: "Google (Firebase Authentication)",
    what: "Your email and password, or your Google account’s name, email and photo. Your password never reaches my server.",
  },
  {
    when: "Using the app, or opening a shared link",
    who: "Cloudflare, which passes traffic on, and Render, which hosts my server and database",
    what: "What you send and see in DesiCrics",
  },
  {
    when: "Getting notifications",
    who: "Google (Firebase Cloud Messaging)",
    what: "A code that identifies the app on your phone, and the notification itself, which can include names and scores",
  },
  {
    when: "Using or crashing the app",
    who: "Google (Google Analytics for Firebase and Firebase Crashlytics)",
    what: "The usage and crash reports described below",
  },
  {
    when: "Scoring by voice",
    who: "Your phone’s own speech service, often Google’s",
    what: "What you say. DesiCrics gets only the text, and uses it on your phone to fill in the ball.",
  },
];

export default function Privacy() {
  const mail = <a href={`mailto:${contact.email}?subject=DesiCrics%20privacy`}>{contact.email}</a>;
  return (
    <Shell>
      <main className="dc-policy">
        <h1>Privacy policy</h1>
        <p className="dc-date">DesiCrics for Android, and the web pages its links open. Last updated {desicrics.policyDate}.</p>

        <div className="dc-short">
          <p>
            <b>In short:</b> cricket on DesiCrics is public. Anyone can see players’ names, photos, cities, matches and
            stats. Your email and the mobile number on your profile aren’t shown to other users. There are no ads and your
            data isn’t sold. You can delete your account in the app.
          </p>
        </div>

        <h2>Who this is from</h2>
        <p>
          DesiCrics is made by {profile.firstName} {profile.lastName}, an independent developer in India. For anything about
          privacy, write to {mail}.
        </p>

        <h2>What DesiCrics keeps</h2>
        <ul>
          <li>
            <b>Your account:</b> your email address and an account ID. If you sign in with Google, your name and photo from
            Google are filled in on your profile, and you can change them.
          </li>
          <li>
            <b>Your profile:</b> your name and mobile number, which are required, and your city, playing role, batting and
            bowling style, and photo.
          </li>
          <li>
            <b>Your cricket:</b> matches and every ball scored, teams, tournaments, auctions, and the stats worked out from
            them.
          </li>
          <li>
            <b>What you post:</b> “Looking for” posts and replies, and the grounds, umpires and scorers you add to the
            directory.
          </li>
          <li>
            <b>The rest:</b> who you follow or block, reports you send, your notifications, a code for sending notifications
            to your phone, and messages to support with your app and Android version.
          </li>
        </ul>
        <p>
          This is kept on my server. It’s used to run the app: to sign you in, keep scores and stats, connect players and
          teams, send notifications, act on reports and answer you.
        </p>

        <h2>People you add</h2>
        <p>
          You can add players who don’t have an account, with their name and, if you like, their mobile number. Their name and
          stats are public. Their number isn’t shown to other users; it’s there to help match them to their account later. The
          same goes for people you add to the directory, except that a number there can be seen by anyone signed in. Add
          someone only if they’re happy with that.
        </p>
        <p>If someone added you and you want your name or number taken out, write to {mail}.</p>

        <h2>Who can see what</h2>
        <div className="dc-table" role="region" aria-label="Who can see what" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">What</th>
                <th scope="col">Who can see it</th>
              </tr>
            </thead>
            <tbody>
              {seen.map((s) => (
                <tr key={s.what}>
                  <td>{s.what}</td>
                  <td data-label="Who can see it">{s.who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          If you block someone, you two no longer see each other’s “Looking for” posts, replies or directory entries. Matches,
          stats and profiles stay public.
        </p>

        <h2>Other companies that handle it</h2>
        <div className="dc-table" role="region" aria-label="Companies that handle DesiCrics data" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">When</th>
                <th scope="col">Who</th>
                <th scope="col">What they get</th>
              </tr>
            </thead>
            <tbody>
              {services.map((s) => (
                <tr key={s.when}>
                  <td>{s.when}</td>
                  <td data-label="Who">{s.who}</td>
                  <td data-label="What they get">{s.what}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          The app talks to my server and these companies over encrypted connections. They also see your internet (IP) address,
          and may keep data outside India. If a player’s photo came from their Google account, it loads from Google.
        </p>

        <h2>Usage and crash reports</h2>
        <p>
          The Android app sends these to Google so I can fix crashes and see which features get used. They’re always on;
          there’s no switch for them in the app.
        </p>
        <ul>
          <li>
            <b>Sent:</b> crashes, when and how long you use the app, events such as “match created” with details like the
            number of overs, your phone’s model, system, language and app version, and a random ID for this installation.
            Google can estimate your country or city from your internet address.
          </li>
          <li>
            <b>Not added by DesiCrics:</b> your name, number, email or account ID.
          </li>
          <li>
            <b>Advertising ID:</b> not used. Test versions of the app made before 25 December 2026 could send it to Google,
            so please update if you have one.
          </li>
        </ul>
        <p>
          Google keeps crash reports for 90 days, and usage data linked to an installation for up to 14 months. See{" "}
          <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">
            Firebase’s privacy information
          </a>
          . The web pages have no analytics.
        </p>

        <h2>What the app can use on your phone</h2>
        <ul>
          <li>
            <b>Notifications,</b> if you allow them.
          </li>
          <li>
            <b>Storage,</b> only on Android 9 and older, to save pictures you make to your gallery.
          </li>
          <li>
            <b>Photos you pick.</b> DesiCrics gets only the one you choose, and makes a smaller copy before uploading it,
            without the location saved in the original.
          </li>
        </ul>
        <p>DesiCrics doesn’t ask for your location, contacts, camera or microphone.</p>

        <h2>What stays on your phone</h2>
        <p>
          The app keeps your profile, your own recent matches and your teams on your phone so it opens quickly, and clears
          them when you sign out. Your theme and other choices stay until you remove the app or clear its data. If your phone’s
          backup is on, Google may include these in your own backup.
        </p>

        <h2>Keeping and deleting it</h2>
        <p>
          DesiCrics keeps your data until you delete it; nothing is removed by age. If you change your photo, the old one stays
          on the server until you delete your account.
        </p>
        <p>
          To delete your account, open <b>Me</b> in the app and tap <b>Delete account</b> under Settings. You may be asked to
          sign in again first. This can’t be undone.
        </p>
        <ul>
          <li>
            <b>Deleted:</b> your sign-in, name, email, mobile number, city, photos, team memberships, follows, notifications,
            “Looking for” posts and replies, directory entries, support messages, and the blocks and reports you made.
          </li>
          <li>
            <b>Stays:</b> matches you played and their stats, under the name “Former player”, because they belong to everyone
            who played. Your playing role and styles stay on that record, but aren’t shown. Teams, tournaments and matches you
            made stay too, with any team logo you added.
          </li>
          <li>
            <b>May stay:</b> your name where someone typed it in without linking it to your account, and reports other people
            made about you. Write to me about these.
          </li>
        </ul>
        <p>If you can’t use the app, or want to see, correct or delete something else, write to {mail}.</p>

        <h2>Age</h2>
        <p>
          DesiCrics is for people aged 18 and over. It doesn’t check your age, so if you think someone younger has an account or
          was added by someone, write to {mail}.
        </p>

        <h2>Changes</h2>
        <p>If DesiCrics starts using data differently, this page will change and so will the date at the top.</p>
      </main>
    </Shell>
  );
}
