// Words and links for DesiCrics's page and privacy policy (/desicrics and /desicrics/privacy).

export const desicrics = {
  path: "/desicrics/",
  privacyPath: "/desicrics/privacy/",
  description: "Score, follow and run local cricket, from gully games to weekend leagues. Free, with no ads.",
  repo: "https://github.com/1-harshr/DesiCrics",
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
  /** Shown in the policy; change it whenever the policy changes. */
  policyDate: "25 December 2026",
};
