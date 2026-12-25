import Link from "next/link";
import { Barlow_Condensed, Figtree, JetBrains_Mono } from "next/font/google";
import { GitHubIcon } from "@/components/peakbud/icons";
import { desicrics } from "@/content/desicrics";
import { profile } from "@/content/site";

// The app's own three fonts: scoreboard headings, body text, and figures.
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["600", "700"], variable: "--font-dc-display", display: "swap" });
const body = Figtree({ subsets: ["latin"], weight: "variable", variable: "--font-dc-body", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: "variable", variable: "--font-dc-mono", display: "swap" });

const external = { target: "_blank", rel: "noopener noreferrer" };

function Brand() {
  return (
    <Link className="dc-brand" href={desicrics.path}>
      {/* eslint-disable-next-line @next/next/no-img-element -- a small vector, nothing to optimize */}
      <img src="/desicrics/icon.svg" alt="" width={72} height={72} />
      DesiCrics
    </Link>
  );
}

/** DesiCrics's own look around a page: the app's fonts and colours, its logo, and its links. */
export function Shell({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`dc ${display.variable} ${body.variable} ${mono.variable} ${className}`}>
      <header className="dc-bar">
        <Brand />
        <nav aria-label="DesiCrics elsewhere">
          <a href={desicrics.repo} {...external} aria-label="DesiCrics’s source code on GitHub" title="GitHub">
            <GitHubIcon />
          </a>
        </nav>
      </header>
      {children}
      <footer className="dc-foot">
        <div>
          <Brand />
          <nav aria-label="More">
            <a href={desicrics.privacy} {...external}>Privacy policy</a>
            <a href={desicrics.repo} {...external}>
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
