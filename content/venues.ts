import type { SourceRef, Venue } from "@/lib/types";

const S = {
  rcb: { label: "Rwanda Convention Bureau", url: "https://rcb.rw/venues/kigali-convention-centre" },
  visit: { label: "Visit Rwanda — Meet in Rwanda", url: "https://visitrwanda.com/meet-in-rwanda/kigali-convention-centre/" },
  aipc: { label: "AIPC venue profile", url: "https://aipc.org/?p=1351" },
  wiki: { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kigali_Convention_Centre" },
  gac: {
    label: "Google Arts & Culture — Office of the Government Spokesperson",
    url: "https://artsandculture.google.com/asset/kigali-convention-centre-0021/DQGcWNECAbbgLQ",
  },
} satisfies Record<string, SourceRef>;

export const venueSources = S;

/** Complex-wide figures used on the homepage and venue overview. */
export const keyFigures = [
  { value: "2,600", label: "Seats beneath the dome", note: "Auditorium capacity", source: S.wiki },
  { value: "18", label: "Distinct venues", note: "Auditorium, halls, meeting rooms & lounges", source: S.visit },
  { value: "5,000+", label: "Delegates at one time", note: "Across the complex", source: S.rcb },
  { value: "292", label: "Hotel rooms", note: "Radisson Blu, connected to KCC", source: S.wiki },
] as const;

export const venues: Venue[] = [
  {
    slug: "auditorium",
    name: "The Auditorium",
    kind: "auditorium",
    kicker: "Beneath the dome",
    summary:
      "The heart of KCC. A flexible auditorium designed to reflect the inside of the King's Palace — scaled for summits of 100 or audiences of 2,600.",
    description: [
      "Set within the illuminated dome, the Auditorium is the stage on which KCC has welcomed heads of state, global institutions and thousands of delegates. Its form draws on the royal huts of the King's Palace at Nyanza — a gathering place translated into contemporary architecture.",
      "The space adapts from intimate summit plenaries to full-house conferences and performances, making it the natural home for opening ceremonies, keynote sessions and landmark announcements.",
    ],
    guests: { min: 100, max: 2600, status: "verified" },
    formats: ["plenary", "conference", "concert"],
    capacities: [
      { label: "Seated audience", value: "Up to 2,600", status: "verified", source: S.wiki },
      { label: "Event scale", value: "From 100-person summits to 2,500+ audiences", status: "verified", source: S.visit },
      { label: "Theatre seats (listed)", value: "2,606", status: "reported", source: S.aipc },
    ],
    features: [
      "Inspired by the interior of the King's Palace",
      "Plenary, summit, ceremony and concert formats",
      "Set beneath KCC's colour-changing illuminated dome",
      "Auditorium Club hospitality on site",
    ],
    onRequest: ["Stage dimensions", "Standing capacity", "Interpretation booths", "Technical rider & floor plan"],
    imageIds: ["auditorium-summit", "auditorium-mop28", "auditorium-plenary", "auditorium-stage"],
    sources: [S.wiki, S.visit, S.aipc],
  },
  {
    slug: "conference-halls",
    name: "Conference Halls",
    kind: "conference-hall",
    kicker: "Breakouts at scale",
    summary:
      "Large, divisible halls for parallel tracks, regional sessions, workshops and seated dinners — each designed for hundreds of delegates.",
    description: [
      "KCC's large conference halls give congress organisers the parallel capacity that international programmes demand: concurrent tracks, committee sessions and side events running alongside the main plenary.",
      "Halls are serviced by the same technical and catering teams as the Auditorium, so a programme can move fluidly from plenary to breakout to banquet within one building.",
    ],
    guests: { min: 200, max: 900, status: "reported" },
    formats: ["conference", "meeting", "banquet", "reception"],
    capacities: [
      { label: "Per hall", value: "200 – 900 delegates", status: "reported", source: S.aipc },
      { label: "Combined halls", value: "Up to 2,000 delegates", status: "reported", source: S.visit },
      { label: "Number of halls", value: "Confirmed per enquiry", status: "tbc" },
    ],
    features: [
      "Suited to parallel tracks and committee sessions",
      "State-of-the-art technology in every room",
      "Banquet and reception layouts",
      "Direct access to pre-function areas",
    ],
    onRequest: ["Hall names & count", "Dimensions & ceiling heights", "Layout capacities (theatre / classroom / banquet)", "Floor plans"],
    imageIds: [],
    sources: [S.aipc, S.visit],
  },
  {
    slug: "meeting-rooms",
    name: "Meeting Rooms",
    kind: "meeting-room",
    kicker: "Boardroom to briefing",
    summary:
      "Intimate rooms for VIP, bilateral and board meetings of around ten delegates — with partitioned walls that let selected rooms combine into larger spaces.",
    description: [
      "Discreet and close to the main circulation, KCC's smaller rooms are where much of a summit's real work happens: bilaterals, board sessions, press briefings and speaker preparation.",
      "Each meeting room is equipped with state-of-the-art technology, and movable partitions allow selected rooms to be opened up for larger working groups.",
    ],
    guests: { min: 10, max: null, status: "verified" },
    formats: ["meeting"],
    capacities: [
      { label: "Smallest rooms", value: "VIP & board meetings of 10", status: "verified", source: S.visit },
      { label: "Combinable rooms", value: "Movable partitions", status: "reported", source: S.aipc },
    ],
    features: [
      "Bilateral & VIP meeting suites",
      "Board-style and workshop layouts",
      "State-of-the-art technology",
      "Close to the Business Class Lounge",
    ],
    onRequest: ["Room schedule & capacities", "Dimensions", "Floor plans"],
    imageIds: [],
    sources: [S.visit, S.aipc],
  },
  {
    slug: "pre-function-exhibition",
    name: "Pre-function & Exhibition Areas",
    kind: "exhibition",
    kicker: "Exhibit, gather, celebrate",
    summary:
      "Generous pre-function space with movable partitioned walls — configured for exhibitions, receptions, coffee breaks, lunches, gala dinners and banquets.",
    description: [
      "The pre-function area is KCC's most transformable space. Movable partitioned walls allow it to become an exhibition floor by day and a banqueting room by night.",
      "It is where delegates meet between sessions — the networking heart of every congress, and the natural stage for sponsors, trade exhibitors and gala celebrations.",
    ],
    guests: { min: null, max: null, status: "tbc" },
    formats: ["exhibition", "reception", "banquet"],
    capacities: [
      { label: "Uses", value: "Exhibitions, receptions, banquets, sports events", status: "verified", source: S.visit },
      { label: "Exhibition space (listed)", value: "7,909 m²", status: "reported", source: S.aipc },
      { label: "Banquet capacity", value: "Confirmed per enquiry", status: "tbc" },
    ],
    features: [
      "Movable partitioned walls",
      "Exhibition & sponsor showcase layouts",
      "Coffee breaks, lunches & gala dinners",
      "Flows directly from the Auditorium & halls",
    ],
    onRequest: ["Net exhibition area", "Booth grid & floor loading", "Banquet & cocktail capacities", "Floor plans"],
    imageIds: ["kcc-entrance", "arrival-walkway"],
    sources: [S.visit, S.aipc],
  },
  {
    slug: "business-lounge",
    name: "Business Class Lounge",
    kind: "lounge",
    kicker: "Private & considered",
    summary:
      "An exclusive lounge for VIP delegates, speakers and hosts — a quiet setting for private conversations away from the plenary floor.",
    description: [
      "The Business Class Lounge offers a calm, private setting for VIP hospitality, speaker green-room use and discreet conversations between sessions.",
      "Combined with the Auditorium Club, Filini Restaurant and Piazza Bar, it completes KCC's on-site hospitality offer.",
    ],
    guests: { min: null, max: null, status: "tbc" },
    formats: ["meeting", "reception"],
    capacities: [{ label: "Capacity", value: "Confirmed per enquiry", status: "tbc" }],
    features: ["VIP & speaker hospitality", "Private meetings", "Close to the Auditorium"],
    onRequest: ["Capacity", "Opening hours for events", "Floor plan"],
    imageIds: [],
    sources: [S.visit],
  },
];

export const formatLabels: Record<string, string> = {
  plenary: "Plenary / summit",
  conference: "Conference session",
  meeting: "Board / bilateral meeting",
  exhibition: "Exhibition",
  banquet: "Gala dinner / banquet",
  reception: "Reception",
  concert: "Concert / performance",
};
