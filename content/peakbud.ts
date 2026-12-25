// Words and links for PeakBud's page and privacy policy (/peakbud and /peakbud/privacy).

export const peakbud = {
  path: "/peakbud/",
  privacyPath: "/peakbud/privacy/",
  description: "Point your phone at the mountains and see their names. Works offline.",
  repo: "https://github.com/1-harshr/PeakBud",
  /** While the app is in testing, only invited testers can open this. */
  play: { name: "Google Play", href: "https://play.google.com/store/apps/details?id=com.harsh.peakbud" },
  instagram: { name: "Instagram", handle: "@peakbud_app", href: "https://www.instagram.com/peakbud_app/" },
  /** PeakBud has no channel of its own; its videos go on this one. */
  youtube: { name: "YouTube", handle: "Musafir Ki Baatein", href: "https://www.youtube.com/@musafir_ki_baatein" },
  /** YouTube id of "Send me a photo of Everest"; while empty, the page leaves the film out. */
  film: "",
  /** Play invites testers by their Google account, so the email asks for it. */
  /** Anyone can join: first the testers' group, then the test itself on Google Play. */
  join: { group: "https://groups.google.com/g/peakbud-testers", optIn: "https://play.google.com/apps/testing/com.harsh.peakbud" },
  /** The newest GitHub release's files, so these never need changing. The IPA is unsigned: people sign it themselves. */
  downloads: {
    apk: "https://github.com/1-harshr/PeakBud/releases/latest/download/PeakBud.apk",
    ipa: "https://github.com/1-harshr/PeakBud/releases/latest/download/PeakBud-unsigned.ipa",
    ipaHelp: "https://github.com/1-harshr/PeakBud/blob/main/docs/releasing.md#installing-on-an-iphone",
  },
  /** The app's own tutorial, in its own words (tutorial_* in the app's strings.xml). */
  steps: [
    {
      name: "Point at the mountains",
      text: "Hold your phone up in Camera, and PeakBud puts names on the peaks you can see. Tap a name for its height and distance.",
    },
    {
      name: "See the skyline",
      text: "Cloudy, or indoors? Skyline draws the mountains around you. Drag to look around, pinch to zoom.",
    },
    {
      name: "Download before you go",
      text: "Pick a hiking area while you have internet. Once downloaded, everything works offline on the trail.",
    },
  ],
  /** Whose work PeakBud is built on. Keep in step with "Map and peak credits" in the app. */
  credits: [
    {
      what: "Peak names",
      who: [
        { name: "OpenStreetMap contributors", href: "https://www.openstreetmap.org/copyright" },
        { name: "GeoNames", href: "https://www.geonames.org/" },
        { name: "Wikidata", href: "https://www.wikidata.org/" },
      ],
    },
    { what: "Terrain", who: [{ name: "Mapzen terrain tiles on AWS", href: "https://registry.opendata.aws/terrain-tiles/" }] },
    {
      what: "Maps",
      who: [
        { name: "OpenTopoMap", href: "https://opentopomap.org/about" },
        { name: "OpenFreeMap", href: "https://openfreemap.org/" },
      ],
    },
    { what: "Film music", who: [{ name: "“Perspectives” by Kevin MacLeod", href: "https://incompetech.com/" }] },
  ],
  /** Shown in the policy; change it whenever the policy changes. */
  policyDate: "25 December 2026",
};
