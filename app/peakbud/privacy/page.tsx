import type { Metadata } from "next";
import { Shell } from "@/components/peakbud/Shell";
import { peakbud } from "@/content/peakbud";
import { contact, profile } from "@/content/site";
import "../peakbud.css";

const title = "PeakBud privacy policy";
const description = "What the PeakBud app does with your location, camera, photos and usage data, and who receives it.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: peakbud.privacyPath },
  icons: { icon: "/peakbud/icon.svg", apple: "/peakbud/icon.png" },
  openGraph: { type: "website", url: peakbud.privacyPath, siteName: "PeakBud", title, description },
  twitter: { card: "summary", title, description },
};

// Who gets a place or a search, when, and what exactly. Keep in step with the app's network code.
const services = [
  {
    when: "Showing the name of the place you’re at, or where a photo was taken",
    who: "Your phone’s place name service: normally Google on Android, Apple on iPhone",
    what: "The exact coordinates. While the app is open and online, it asks again after you move about 500 m.",
  },
  {
    when: "Searching for a place or peak",
    who: "The same service, and Photon by komoot for peaks in the online view",
    what: "The words you type",
  },
  {
    when: "Downloading the ground around a spot",
    who: "Overpass (overpass.private.coffee or overpass-api.de) and Amazon Web Services",
    what: "The edges of a box around the spot, from which its position can be worked out, and the map squares needed",
  },
  {
    when: "Downloading a ready-made hiking area",
    who: "Amazon Web Services",
    what: "The map squares of that area",
  },
  {
    when: "Using the online view",
    who: "OpenFreeMap and Amazon Web Services",
    what: "The map squares around the spot, which show roughly where it is",
  },
  {
    when: "Opening the map",
    who: "OpenTopoMap",
    what: "The map squares on your screen",
  },
  {
    when: "Checking for new hiking areas and map credits",
    who: "Google (Firebase Hosting) and GitHub",
    what: "Nothing about your location",
  },
];

export default function Privacy() {
  const mail = <a href={`mailto:${contact.email}?subject=PeakBud%20privacy`}>{contact.email}</a>;
  return (
    <Shell>
      <main className="pb-policy">
        <h1>Privacy policy</h1>
        <p className="pb-date">PeakBud for Android and iPhone. Last updated {peakbud.policyDate}.</p>

        <div className="pb-short">
          <p>
            <b>In short:</b> PeakBud has no accounts and no ads, and your data isn’t sold. Your camera picture and photos
            stay on your phone. The peaks are worked out on your phone too, but some online features send a location to
            the map services listed below. Crash and usage reports are on at first, and you can turn them off.
          </p>
        </div>

        <h2>Who this is from</h2>
        <p>
          PeakBud is made by {profile.firstName} {profile.lastName}, an independent developer in India. For anything about
          privacy, write to {mail}.
        </p>

        <h2>Location</h2>
        <p>
          With your permission, PeakBud uses your precise location, your height and the phone’s compass to work out which
          peaks are around you. This happens on your phone, and only while you’re using the app. I don’t run a server that
          receives your location.
        </p>
        <p>
          You can say no and choose a spot yourself. You can also change the permission at any time in your phone’s
          settings.
        </p>

        <h2>What leaves your phone, and who gets it</h2>
        <p>These features use other people’s services. Everything is sent over an encrypted connection.</p>
        <div className="pb-table" role="region" aria-label="Services PeakBud uses" tabIndex={0}>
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
          Like any website you visit, these services also see your internet (IP) address, and they handle it under their
          own privacy policies. PeakBud doesn’t send them your name or email. With no internet connection, nothing is
          sent.
        </p>
        <p>If you tap to open a peak in a maps app, that app gets the peak’s position.</p>

        <h2>Camera and photos</h2>
        <ul>
          <li>The camera picture is used on your phone to place the names. It isn’t uploaded.</li>
          <li>A picture you take in PeakBud is saved to your phone, without your coordinates in the file. The names drawn on it can still show where you were.</li>
          <li>
            If you pick a photo to name its peaks, PeakBud reads its location, direction, height, lens and date on your
            phone. The photo isn’t uploaded, but its location can go to the services above.
          </li>
          <li>Pictures leave your phone only when you share them, or if your phone backs up your photos.</li>
        </ul>

        <h2>Crash and usage reports</h2>
        <p>
          PeakBud uses Google’s Firebase Crashlytics and Google Analytics for Firebase to find crashes and learn which
          features get used. <b>This is on at first.</b> To stop it, turn off “Send crash reports and usage” in Settings.
        </p>
        <ul>
          <li>
            <b>Sent:</b> crashes and errors, the screens and features you use, which ready-made hiking area you open, your
            phone’s model, system and app version, and a random ID for this installation.
          </li>
          <li>
            <b>Not sent:</b> your coordinates, your photos, or the words you search for. PeakBud doesn’t use the
            advertising ID.
          </li>
          <li>Google can estimate your country or city from your internet address.</li>
        </ul>
        <p>
          Google keeps crash reports for 90 days, and usage data linked to an installation for up to 14 months. See{" "}
          <a href="https://firebase.google.com/support/privacy" target="_blank" rel="noopener noreferrer">
            Firebase’s privacy information
          </a>
          .
        </p>

        <h2>What stays on your phone, and deleting it</h2>
        <p>
          Your settings, the areas you downloaded (with the spot they’re centred on) and saved map squares are kept on your
          phone. If your phone’s backup is on, Google or Apple may include them in your own backup.
        </p>
        <p>
          You can delete an area in the app. Removing PeakBud, or clearing its data in Android’s settings, deletes the rest
          from the phone. Pictures you saved stay in your gallery.
        </p>
        <p>
          PeakBud has no accounts, so reports aren’t tied to your name and I usually can’t tell which are yours. If you want
          to ask about your data or have it deleted, write to {mail} and I’ll do what I can.
        </p>

        <h2>Children</h2>
        <p>PeakBud isn’t aimed at children under 13, and I don’t knowingly collect their data.</p>

        <h2>Changes</h2>
        <p>If PeakBud starts using data differently, this page will change and so will the date at the top.</p>
      </main>
    </Shell>
  );
}
