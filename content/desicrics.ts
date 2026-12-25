// Words and links for DesiCrics's page (/desicrics).

export const desicrics = {
  path: "/desicrics/",
  /** The one official policy, kept with the app (web/public/privacy.html in its repo). */
  privacy: "https://desicrics-api.desicrics-proxy.workers.dev/privacy",
  description: "Score, follow and run local cricket, from gully games to weekend leagues. Free, with no ads.",
  repo: "https://github.com/1-harshr/DesiCrics",
  /** The newest GitHub release's file, so this never needs changing. */
  apk: "https://github.com/1-harshr/DesiCrics/releases/latest/download/DesiCrics.apk",
  steps: [
    {
      name: "Score every ball",
      text: "Pick the teams, do the toss, then tap what happened. A wicket sheet asks how they got out, and undo fixes slips.",
    },
    {
      name: "Share the match",
      text: "Send a link to family and teammates. The scorecard opens in any browser, with no app and no account.",
    },
    {
      name: "Watch stats add up",
      text: "Every ball counts towards runs, wickets, averages and form. Nobody has to keep a notebook.",
    },
  ],
  /** Whose work DesiCrics is built on: its fonts (app/designsystem) and its city list (docs/cities.md). */
  credits: [
    {
      what: "Fonts",
      who: [
        { name: "Barlow Condensed", href: "https://fonts.google.com/specimen/Barlow+Condensed" },
        { name: "Figtree", href: "https://fonts.google.com/specimen/Figtree" },
        { name: "JetBrains Mono", href: "https://www.jetbrains.com/lp/mono/" },
      ],
    },
    { what: "City names", who: [{ name: "GeoNames", href: "https://www.geonames.org/" }] },
  ],
};
