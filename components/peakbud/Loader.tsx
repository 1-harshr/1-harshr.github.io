"use client";

import { useEffect, useState } from "react";

const LONGEST = 5000; // a slow connection still gets the page
const SHORTEST = 900; // long enough to see the climb, so it never flickers
const FADE = 450;

// Once per visit: coming back from the privacy policy has nothing left to load.
let shown = false;

const once = (target: EventTarget, ...events: string[]) =>
  new Promise<void>((resolve) => events.forEach((e) => target.addEventListener(e, () => resolve(), { once: true })));

/** What the top of the page needs: its fonts, its images and stylesheets, and the recording in the phone. */
function parts() {
  const video = document.querySelector<HTMLVideoElement>(".pb-hero video");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  return [
    document.fonts.ready,
    document.readyState === "complete" ? Promise.resolve() : once(window, "load"),
    !video || still || video.error || video.readyState >= 3 ? Promise.resolve() : once(video, "canplay", "error"),
  ];
}

/** Covers the page until it is ready, while the icon's hiker climbs to the summit. CSS lifts it if scripts never run. */
export function Loader() {
  const [climbed, setClimbed] = useState(0);
  const [state, setState] = useState<"on" | "leaving" | "gone">(shown ? "gone" : "on");

  useEffect(() => {
    if (shown) return;
    let left = false;
    const timers: ReturnType<typeof setTimeout>[] = [];
    const after = (ms: number) => new Promise<void>((resolve) => timers.push(setTimeout(resolve, ms)));

    const all = parts();
    all.forEach((p) => p.then(() => !left && setClimbed((n) => n + 1 / all.length)));
    Promise.all([Promise.race([Promise.all(all), after(LONGEST)]), after(SHORTEST)]).then(async () => {
      if (left) return;
      shown = true;
      setState("leaving");
      await after(FADE);
      if (!left) setState("gone");
    });
    return () => {
      left = true;
      timers.forEach(clearTimeout);
    };
  }, []);

  if (state === "gone") return null;
  return (
    <div className="pb-load" data-leaving={state === "leaving" || undefined} role="status" style={{ "--climbed": climbed } as React.CSSProperties}>
      <svg className="pb-load-scene" viewBox="0 0 320 150" aria-hidden="true">
        <path className="pb-load-ridge" d="M12 138 70 102 104 118 196 46 240 92 262 80 308 138" />
        <path className="pb-load-route" pathLength={1} d="M12 138 70 102 104 118 196 46" />
        <g className="pb-load-hiker">
          <path
            fill="#fff"
            transform="scale(.05) translate(-450 40)"
            d="M420,-379L351,-65q-2,11 -11,18t-20,7q-15,0 -24.5,-11.5T289,-77l114,-583q5,-24 23,-37t38,-13q20,0 37.5,9t28.5,26l39,64q19,32 52.5,57t78.5,39v-55q0,-8 6,-14t14,-6q8,0 14,6t6,14v510q0,8 -6,14t-14,6q-8,0 -14,-6t-6,-14v-394q-51,-11 -96,-39t-80,-69l-29,145 76,72q5,5 7,10.5t2,11.5v253q0,13 -8.5,21.5T550,-40q-13,0 -21.5,-8.5T520,-70v-214l-100,-95ZM270,-448l-46,-9q-12,-2 -18.5,-12.5T201,-492l30,-157q5,-29 31,-44.5t57,-9.5q12,2 19,13t5,23l-38,195q-2,12 -12.5,19t-22.5,5ZM530,-754q-30,0 -51.5,-21.5T457,-827q0,-30 21.5,-51.5T530,-900q30,0 51.5,21.5T603,-827q0,30 -21.5,51.5T530,-754Z"
          />
        </g>
      </svg>
      <p>Loading PeakBud</p>
    </div>
  );
}
