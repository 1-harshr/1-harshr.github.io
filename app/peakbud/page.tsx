import type { Metadata } from "next";
import Link from "next/link";
import { Backdrop } from "@/components/peakbud/Backdrop";
import { Film } from "@/components/peakbud/Film";
import { InstagramIcon, YouTubeIcon } from "@/components/peakbud/icons";
import { Loader } from "@/components/peakbud/Loader";
import { LoopVideo } from "@/components/peakbud/LoopVideo";
import { Shell } from "@/components/peakbud/Shell";
import { peakbud } from "@/content/peakbud";
import "./peakbud.css";

const title = "PeakBud: see the names of the peaks around you";
const share = { url: "/peakbud/share.jpg", width: 1200, height: 630, alt: "PeakBud on a phone, naming the peaks around Kala Patthar" };

export const metadata: Metadata = {
  title,
  description: peakbud.description,
  keywords: ["PeakBud", "mountain names", "peak finder", "Himalaya", "trekking", "offline", "Android"],
  alternates: { canonical: peakbud.path },
  icons: { icon: "/peakbud/icon.svg", apple: "/peakbud/icon.png" },
  openGraph: { type: "website", url: peakbud.path, siteName: "PeakBud", title, description: peakbud.description, images: [share] },
  twitter: { card: "summary_large_image", title, description: peakbud.description, images: [share.url] },
};

export default function PeakBud() {
  return (
    <Shell className="pb-home">
      <Loader />
      <main>
        <section className="pb-hero">
          <Backdrop />
          <div className="pb-hero-in">
            <div className="pb-hero-text">
              <h1>See the names of the peaks around you</h1>
              <p>{peakbud.description}</p>
              <div className="pb-actions">
                <a className="pb-button" href={peakbud.join.group} target="_blank" rel="noopener noreferrer">
                  Join the Android test
                </a>
                {peakbud.film && <a className="pb-watch" href="#film">Watch the film</a>}
              </div>
              <p className="pb-join">
                Join the group, then{" "}
                <a href={peakbud.join.optIn} target="_blank" rel="noopener noreferrer">
                  become a tester
                </a>{" "}
                on Google Play with the same account.
              </p>
              <p className="pb-join">
                Or download it yourself: <a href={peakbud.downloads.apk}>Android (APK)</a> or{" "}
                <a href={peakbud.downloads.ipa}>iPhone (IPA)</a>. The iPhone file{" "}
                <a href={peakbud.downloads.ipaHelp} target="_blank" rel="noopener noreferrer">
                  needs signing first
                </a>
                .
              </p>
            </div>
            <LoopVideo
              className="pb-phone"
              src="/peakbud/demo.mp4"
              poster="/peakbud/demo.webp"
              label="PeakBud on a phone at Kala Patthar in Nepal: the skyline turns to Mount Everest, a tap shows its height and distance, and the round compass names the peaks all around"
            />
          </div>
        </section>

        <section className="pb-part pb-steps" aria-label="How PeakBud works">
          {peakbud.steps.map((s) => (
            <div key={s.name}>
              <h2>{s.name}</h2>
              <p>{s.text}</p>
            </div>
          ))}
        </section>

        <section className="pb-part pb-wide">
          <LoopVideo
            className="pb-phone pb-phone-wide"
            src="/peakbud/skyline.mp4"
            poster="/peakbud/skyline.webp"
            label="Basic mode on a phone held sideways, turning from Mount Everest and Lhotse to Ama Dablam"
          />
          <div className="pb-modes">
            <p>
              <b>Basic</b> shows the peaks you can see, and how far each one rises above you.
            </p>
            <p>
              <b>Classic</b> adds full heights and a round compass, with the peaks a nearer ridge is hiding.
            </p>
          </div>
        </section>

        <section id="film" className="pb-part pb-film">
          {peakbud.film && (
            <Film
              id={peakbud.film}
              title="Send me a photo of Everest"
              about="A one-minute film about a trek, a photo and the wrong mountain."
            />
          )}
          <ul className="pb-follow">
            <li>
              <a href={peakbud.instagram.href} target="_blank" rel="noopener noreferrer">
                <InstagramIcon />
                <span>
                  {peakbud.instagram.name}
                  <small>{peakbud.instagram.handle}</small>
                </span>
              </a>
            </li>
            <li>
              <a href={peakbud.youtube.href} target="_blank" rel="noopener noreferrer">
                <YouTubeIcon />
                <span>
                  {peakbud.youtube.name}
                  <small>PeakBud’s videos, on {peakbud.youtube.handle}</small>
                </span>
              </a>
            </li>
          </ul>
        </section>

        <div className="pb-part pb-end">
          <section>
            <h2>Good to know</h2>
            <p>
              Labels are estimates. Compass interference, GPS error, clouds and trees affect what you actually see, so
              don’t use PeakBud to find your way.
            </p>
            <p>
              No account and no ads. Some online features send a place to a map service, and the{" "}
              <Link href={peakbud.privacyPath}>privacy policy</Link> says which.
            </p>
          </section>
          <section>
            <h2>Credits</h2>
            <dl>
              {peakbud.credits.map((c) => (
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
          </section>
        </div>
      </main>
    </Shell>
  );
}
