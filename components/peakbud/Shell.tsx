import Link from "next/link";
import { Roboto } from "next/font/google";
import { GitHubIcon, InstagramIcon, PlayStoreIcon, YouTubeIcon } from "@/components/peakbud/icons";
import { peakbud } from "@/content/peakbud";
import { profile } from "@/content/site";

// The app uses the phone's own sans font; on Android that is Roboto, the one in the recordings.
const roboto = Roboto({ subsets: ["latin"], weight: "variable", variable: "--font-roboto", display: "swap" });

const external = { target: "_blank", rel: "noopener noreferrer" };

export function Logo() {
  return (
    // eslint-disable-next-line @next/next/no-img-element -- a small vector, nothing to optimize
    <img src="/peakbud/icon.svg" alt="" width={72} height={72} />
  );
}

/** PeakBud's own look around a page: the app's font and colours, its logo, and its links. */
export function Shell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`pb ${roboto.variable} ${className}`}>
      <header className="pb-bar">
        <Link className="pb-brand" href={peakbud.path}>
          <Logo />
          PeakBud
        </Link>
        <nav aria-label="PeakBud elsewhere">
          <a href={peakbud.play.href} {...external} aria-label="PeakBud on Google Play" title={peakbud.play.name}>
            <PlayStoreIcon />
          </a>
          <a href={peakbud.instagram.href} {...external} aria-label={`PeakBud on Instagram, ${peakbud.instagram.handle}`} title="Instagram">
            <InstagramIcon />
          </a>
          <a href={peakbud.youtube.href} {...external} aria-label={`PeakBud videos on YouTube, on ${peakbud.youtube.handle}`} title="YouTube">
            <YouTubeIcon />
          </a>
          <a href={peakbud.repo} {...external} aria-label="PeakBud’s source code on GitHub" title="GitHub">
            <GitHubIcon />
          </a>
        </nav>
      </header>
      {children}
      <footer className="pb-foot">
        <div>
          <Link className="pb-brand" href={peakbud.path}>
            <Logo />
            PeakBud
          </Link>
          <nav aria-label="More">
            <Link href={peakbud.privacyPath}>Privacy policy</Link>
            <a href={peakbud.repo} {...external}>
              Source code
            </a>
            <Link href="/">
              Made by {profile.firstName} {profile.lastName}
            </Link>
          </nav>
        </div>
      </footer>
    </div>
  );
}
