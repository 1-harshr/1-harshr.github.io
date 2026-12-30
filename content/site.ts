// Everything you see on the site lives here.
// Edit this file to add projects, poems, travel photos or update links.

export type Job = {
  company: string;
  role: string;
  when: string;
  about: string;
};

export type Project = {
  name: string;
  /** Leave out for private code; the entry then needs a page or a live site. */
  repo?: string;
  /** The project's own page on this site; its entry opens this instead of the repo. */
  page?: string;
  /** Live site hosted elsewhere; its entry opens this instead of the repo. */
  live?: string;
  platforms: string;
  description: string;
  tools?: string;
  featured?: boolean;
};

export type Testimonial = {
  quote: string;
  by: string;
};

export type TravelPhoto = {
  place: string;
  year: string;
  /** Path inside /public, e.g. "/travel/kedarkantha.jpg". Leave empty for a placeholder. */
  src?: string;
  /** Describes the photo for screen readers. */
  alt?: string;
  /** Shape of the tile in the gallery. */
  ratio: "3/4" | "1/1" | "4/5" | "3/2" | "2/3" | "4/3" | "1/2";
};

export type Poem = {
  title: string;
  year: string;
  lines: string[];
};

export const profile = {
  firstName: "Harsh",
  lastName: "Ranjan",
  /** Live address of the site, used for canonical URLs, the sitemap and social previews. */
  url: "https://1-harshr.github.io",
  location: "Daltonganj",
  school: "IIT Kanpur",
  tagline:
    "Hey, I’m Harsh. I build the server, the API, and the app in your pocket, then go climb a mountain to debug.",
  taglineAside: "Mobile is my home turf. IIT Kanpur, 2024.",
  description:
    "Harsh Ranjan, software engineer building complete products, from backend to mobile. IIT Kanpur, 2024.",
  photo: {
    src: "/me.jpg",
    alt: "Harsh sitting on a stone wall in front of a green Himalayan ridge under a clear blue sky",
  },
};

export const about = {
  paragraphs: [
    "I’m an engineer who builds complete solutions: the backend, the APIs, and the apps people actually hold in their hands. I like owning the whole path, from the database schema to the last animation on screen.",
    "Mobile is my specialization. I work across native Android with Jetpack Compose, native iOS with Swift, and Kotlin Multiplatform when one codebase should serve both. On the server side I build with Kotlin and Spring, TypeScript and Python.",
    "I graduated from IIT Kanpur in 2024. Away from the keyboard I’m at the gym or on the road, often somewhere in the mountains, which is how half my side projects start.",
  ],
  facts: [
    { label: "Based in", value: profile.location },
    { label: "Studied at", value: profile.school },
    { label: "Focus", value: "End-to-end products, mobile first" },
  ],
};

export const jobs: Job[] = [
  {
    company: "Sortly",
    role: "Software Engineer",
    when: "Now",
    about: "Inventory management, used by teams to track everything they own",
  },
  {
    company: "ixigo",
    role: "Software Engineer 2",
    when: "Aug '24 - Feb '26",
    about: "Curated a net new AI-powered travel search experience for ixigo",
  },
];

const gh = "https://github.com/1-harshr";

export const projects: Project[] = [
  {
    name: "GTE Daltonganj",
    page: "/gtedaltonganj/",
    platforms: "Android",
    description:
      "An open-world game set in Daltonganj. Walk, cycle or drive an auto past its chowks, railway station and river front.",
    tools: "Unity, C#",
  },
  {
    name: "Grasslands Resort",
    repo: `${gh}/grasslandresortWebsite`,
    live: "https://grasslandresort.com/",
    platforms: "Web",
    description:
      "The website for my brother’s resort beside Kaziranga National Park, with an interactive 3D tour guests can explore in their browser.",
  },
  {
    name: "DesiCrics",
    repo: `${gh}/DesiCrics`,
    page: "/desicrics/",
    platforms: "Android, Backend",
    description:
      "A replica of CricHeros, free of cost and ad-free, built in Kotlin Multiplatform. Deployed via Render.",
    tools: "Compose, Ktor, KMP, PostgreSQL",
  },
  {
    name: "PeakBud",
    repo: `${gh}/PeakBud`,
    page: "/peakbud/",
    platforms: "Android",
    description:
      "A hiking companion that tells you which mountain you’re looking at, using local elevation and peak data through the camera.",
    tools: "Jetpack Compose, CameraX, Coroutines, Room, DataStore",
  },
  {
    name: "notesKMP",
    repo: `${gh}/notesKMP`,
    platforms: "Android, iOS, Server",
    description:
      "A complete notes app for both platforms plus its backend, written entirely in Kotlin Multiplatform.",
  },
  {
    name: "My Gym",
    repo: `${gh}/GymManager`,
    platforms: "Mobile, Web, Server",
    description:
      "An offline-first app for running a gym day to day: members, plans, payments, dues and renewal reminders, all without a server.",
  },
  {
    name: "FitTrack",
    repo: `${gh}/FitTrack`,
    platforms: "Android",
    description: "An end-to-end gym solution on mobile, built in Kotlin.",
  },
  {
    name: "GymManagementBackend",
    repo: `${gh}/GymManagementBackend`,
    platforms: "Backend",
    description:
      "Custom gym management software that runs the whole operation on the server side, written in TypeScript.",
  },
  {
    name: "WakeFit",
    repo: `${gh}/WakeFit`,
    platforms: "Android, iOS",
    description:
      "An alarm that only switches off after you do your pushups. Built with Compose Multiplatform.",
  },
  {
    name: "Gamopedia",
    repo: `${gh}/Gamopedia`,
    platforms: "Android, iOS",
    description: "A game encyclopedia sharing UI and logic across platforms with CMP and KMM.",
  },
  {
    name: "WeatherApp",
    repo: `${gh}/WeatherApp`,
    platforms: "iOS",
    description: "A clean, native weather app built with Swift 6.",
  },
  {
    name: "RentalConnect",
    repo: `${gh}/RentalConnect`,
    platforms: "Android",
    description:
      "Connects property owners with their tenants, from listings to day-to-day communication.",
  },
];

// The section and its nav link show up once there's at least one.
export const testimonials: Testimonial[] = [
  {
    quote:
      "We wanted guests to get a real feel for our resort before they arrive. Harsh built us a website with an interactive 3D tour, where you can go from the front lawn to the rooms, the pool and the event lawn, right in your browser. It shows the place in a way photos alone can’t. I’m really happy with how it turned out.",
    by: "Owner, Grasslands Resort, Kaziranga",
  },
];

export const stack = [
  { group: "Android", items: "Kotlin, Jetpack Compose, Coroutines, Room, DataStore, CameraX" },
  { group: "iOS", items: "Swift 6, native iOS development" },
  { group: "Cross-platform", items: "Kotlin Multiplatform, Compose Multiplatform" },
  { group: "Backend", items: "Kotlin and Spring, TypeScript, Python" },
];

// Drop photos into /public/travel and set `src` to show them.
export const travel: TravelPhoto[] = [
  {
    place: "Kedarnath",
    year: "Oct 2026",
    src: "/travel/kedarnath.jpg",
    alt: "Harsh stretching in front of a snow and rock wall above Kedarnath",
    ratio: "3/4",
  },
  {
    place: "Goa",
    year: "Jul 2026",
    src: "/travel/goa.jpg",
    alt: "Harsh and three friends grinning with fresh coconuts at a roadside stall in Goa",
    ratio: "4/3",
  },
  {
    place: "Triund",
    year: "Apr 2026",
    src: "/travel/triund.jpg",
    alt: "Harsh silhouetted on a boulder, pointing up at the snow-covered Dhauladhar ridge",
    ratio: "3/4",
  },
  {
    place: "Kareri Lake",
    year: "Apr 2026",
    src: "/travel/kareri.jpg",
    alt: "Harsh chatting with a friend on the shore of Kareri Lake, snowy slopes behind",
    ratio: "3/4",
  },
  {
    place: "Dayara Bugyal",
    year: "Oct 2025",
    src: "/travel/dayara-bugyal.jpg",
    alt: "Harsh with a trekking pole on the Dayara meadow, a line of snow peaks behind",
    ratio: "3/4",
  },
  {
    place: "Thailand",
    year: "Feb 2025",
    src: "/travel/thailand.jpg",
    alt: "Harsh wading ankle-deep at a hazy beach in Thailand",
    ratio: "1/2",
  },
  {
    place: "Manali",
    year: "Feb 2025",
    src: "/travel/manali.jpg",
    alt: "Snow-lit peaks at the end of a dark valley in Manali",
    ratio: "4/3",
  },
  {
    place: "Nag Tibba",
    year: "Nov 2024",
    src: "/travel/nagtibba.jpg",
    alt: "A hand-painted van and prayer flags at a mountain viewpoint near Nag Tibba",
    ratio: "4/3",
  },
];

// Add poems here; the section and its nav link show up once there's at least one.
export const poems: Poem[] = [];

export const random = [
  { label: "Currently", value: "Hitting the gym regularly and travelling a lot" },
  { label: "Training", value: "Logging workouts on Strava" },
  { label: "Building", value: "Keeping my GitHub active with side projects" },
  { label: "Fun fact", value: "I wrote an alarm I can’t snooze without doing pushups." },
];

export const contact = {
  heading: "Let’s build something.",
  email: "theharsh68@gmail.com",
  resume: "https://drive.google.com/file/d/1of60OYFuQFKKMEHCOr_0WKzLOI2Q87im/view?usp=sharing",
  links: [
    { label: "GitHub", href: gh },
    { label: "Strava", href: "https://strava.app.link/3ok382Jwh7b" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/harshr20/" },
    { label: "X", href: "https://x.com/roamingHarsh" },
    { label: "Medium", href: "https://medium.com/@theharsh68" },
  ],
};
