import type { Article, Faq, Milestone } from "@/lib/types";

/* ───────────────────────── Architecture story ───────────────────────── */

export const architectureChapters = [
  {
    id: "dome",
    numeral: "I",
    title: "The Dome",
    subtitle: "A royal hut, reimagined",
    text: "The dome-shaped auditorium reproduces a hut of the King's Palace — the royal residence whose woven, conical forms once defined Rwandan ceremony. Inside, the Auditorium was designed to reflect the palace interior: a gathering place for the nation, now a gathering place for the world.",
    source: {
      label: "Office of the Government Spokesperson via Google Arts & Culture",
      url: "https://artsandculture.google.com/asset/kigali-convention-centre-0021/DQGcWNECAbbgLQ",
    },
    imageId: "dome-day",
  },
  {
    id: "weave",
    numeral: "II",
    title: "The Weave",
    subtitle: "A basket in steel and colour",
    text: "Wrapped in vertical ribbons of colour, the hotel façade replicates a traditional Rwandan basket. It recalls agaseke — the lidded woven basket that carries meaning as well as objects: hospitality, care and the giving of gifts.",
    source: {
      label: "Office of the Government Spokesperson via Google Arts & Culture",
      url: "https://artsandculture.google.com/asset/kigali-convention-centre-0021/DQGcWNECAbbgLQ",
    },
    imageId: "hotel-weave",
  },
  {
    id: "light",
    numeral: "III",
    title: "The Light",
    subtitle: "A beacon over Kimihurura",
    text: "After dusk the dome becomes a lantern. Its rings are illuminated and change colour through the night, making KCC one of the most recognisable sights on Kigali's skyline — and a signal, across the city's hills, that the world is gathering.",
    source: { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kigali_Convention_Centre" },
    imageId: "dome-night",
  },
] as const;

/* ───────────────────────── Milestones ───────────────────────── */

export const milestones: Milestone[] = [
  {
    year: "2007",
    title: "A shared ambition",
    text: "Rwandan investors pool resources to develop a convention and hospitality complex at Kimihurura.",
    status: "reported",
  },
  {
    year: "2009",
    title: "Construction begins",
    text: "Work starts on the dome, the hotel and the surrounding complex.",
    status: "verified",
  },
  {
    year: "2016",
    title: "KCC opens to the world",
    text: "Officially launched in July 2016, KCC hosts the World Economic Forum on Africa and the 27th African Union Summit in its first months.",
    status: "verified",
  },
  {
    year: "2016",
    title: "The Kigali Amendment",
    text: "At the 28th Meeting of the Parties to the Montreal Protocol, nations agree the Kigali Amendment to phase down HFCs.",
    status: "verified",
  },
  {
    year: "2022",
    title: "The Commonwealth gathers",
    text: "KCC is at the centre of the Commonwealth Heads of Government Meeting.",
    status: "verified",
  },
  {
    year: "2023",
    title: "Ideas & industries",
    text: "ICLR, MWC Kigali and the WTTC Global Summit bring science, technology and travel leaders to the dome.",
    status: "verified",
  },
  {
    year: "2027",
    title: "Looking ahead",
    text: "EAPCE'27 is announced for KCC, and Kigali is confirmed as host city of the ICCA Congress.",
    status: "verified",
  },
];

/* ───────────────────────── Why Kigali ───────────────────────── */

export const whyKigali = [
  {
    title: "Minutes from the runway",
    text: "KCC sits around 5–6 km from Kigali International Airport (KGL), the hub of RwandAir — delegates can be in the plenary hall on the day they land.",
  },
  {
    title: "A clean, green capital",
    text: "Built across rolling hills at roughly 1,500 metres, Kigali is known for its tidy, tree-lined streets and mild climate all year round.",
  },
  {
    title: "A proven host",
    text: "From the African Union Summit to CHOGM, Kigali has repeatedly hosted the world's most demanding diplomatic and professional gatherings.",
  },
  {
    title: "Rwanda beyond the hall",
    text: "Pre- and post-tours reach Volcanoes, Akagera and Nyungwe national parks — mountain gorillas, savannah and montane rainforest.",
  },
] as const;

export const kigaliHighlights = [
  {
    name: "Kigali Genocide Memorial",
    text: "A place of remembrance and learning at Gisozi — essential to understanding modern Rwanda.",
    url: "https://kgm.rw/",
  },
  {
    name: "Inema Arts Center",
    text: "Contemporary Rwandan art, a short drive from KCC in Kacyiru.",
    url: null,
  },
  {
    name: "Kimironko Market",
    text: "Fabrics, produce and handcrafted baskets — one of the city's liveliest markets.",
    url: null,
  },
  {
    name: "Nyamirambo",
    text: "Kigali's oldest neighbourhood, known for its walking tours, cafés and colourful streets.",
    url: null,
  },
  {
    name: "Volcanoes National Park",
    text: "Mountain gorilla trekking in the Virunga massif, in Rwanda's north-west.",
    url: null,
  },
  {
    name: "Akagera National Park",
    text: "Savannah, lakes and the Big Five in the east of the country.",
    url: "https://www.africanparks.org/the-parks/akagera",
  },
] as const;

/* ───────────────────────── News & media ───────────────────────── */

export const articles: Article[] = [
  {
    slug: "eapce-27",
    title: "Rwanda to host 12th East African Petroleum Conference and Exhibition in 2027",
    publisher: "The New Times",
    kind: "Media coverage",
    date: "2026-08-06",
    url: "https://www.newtimes.co.rw/article/37952/news/featured/rwanda-to-host-12th-east-african-petroleum-conference-and-exhibition-in-2027",
    excerpt: "EAPCE'27 is set for 9–11 March 2027 at Kigali Convention Centre.",
  },
  {
    slug: "icca-2027-kongres",
    title: "ICCA to bring its world-renowned congress to Rwanda and Oman",
    publisher: "Kongres Magazine",
    kind: "Media coverage",
    date: "2026-01",
    url: "https://kongres-magazine.eu/2026/01/icca-to-bring-its-world-renowned-congress-to-rwanda-and-oman/",
    excerpt: "Kigali is named host city of the 2027 ICCA Congress.",
  },
  {
    slug: "icca-2027-tourism-update",
    title: "Kigali to host ICCA Congress 2027",
    publisher: "Tourism Update",
    kind: "Media coverage",
    url: "https://www.tourismupdate.com/article/kigali-to-host-icca-congress-2027",
    excerpt: "The International Congress and Convention Association confirms Kigali for 24–27 October 2027.",
  },
  {
    slug: "icca-what-to-know",
    title: "What to know as Rwanda set to host ICCA Congress",
    publisher: "The New Times",
    kind: "Media coverage",
    url: "https://www.newtimes.co.rw/article/33084/news/rwanda/what-to-know-as-rwanda-set-to-host-icca-congress",
    excerpt: "An explainer on what the congress means for Rwanda's meetings industry.",
  },
  {
    slug: "tech-events-2026",
    title: "Six key technology events coming to Kigali in 2026",
    publisher: "The New Times",
    kind: "Media coverage",
    url: "https://www.newtimes.co.rw/article/32425/news/technology/six-key-technology-events-coming-to-kigali-in-2026",
    excerpt: "A look at the technology conferences on Kigali's 2026 calendar.",
  },
];

/* ───────────────────────── FAQs ───────────────────────── */

export const faqs: Faq[] = [
  {
    topic: "Visiting",
    q: "Where exactly is KCC?",
    a: "KCC is at the Kimihurura Roundabout (KG 2 Roundabout) on Highway KN 5 in Kigali — impossible to miss thanks to the dome. The Radisson Blu Hotel shares the site.",
  },
  {
    topic: "Visiting",
    q: "How far is KCC from Kigali International Airport?",
    a: "Around 5–6 km by road. Journey time depends on traffic and on event-day security arrangements, so allow extra time during major summits.",
  },
  {
    topic: "Visiting",
    q: "Is there parking on site?",
    a: "Yes, KCC has on-site parking within the compound. During large events parking may be managed or restricted by the organiser — check your event's delegate information.",
  },
  {
    topic: "Visiting",
    q: "What is Umuganda and how might it affect my visit?",
    a: "Umuganda is Rwanda's national community-work morning, held on the last Saturday of each month. Many businesses pause and traffic is limited during the morning, so plan travel around it.",
  },
  {
    topic: "Delegates",
    q: "Do I need a visa for Rwanda?",
    a: "Entry rules depend on your nationality and change from time to time. Check the official Directorate General of Immigration and Emigration website before you travel.",
  },
  {
    topic: "Delegates",
    q: "What currency and power sockets are used?",
    a: "The currency is the Rwandan franc (RWF); cards are widely accepted in hotels and larger venues. Rwanda uses 230 V power with Type C and Type J sockets.",
  },
  {
    topic: "Delegates",
    q: "What languages are spoken?",
    a: "Kinyarwanda, English, French and Kiswahili are official languages. English is widely used in business and at events.",
  },
  {
    topic: "Events",
    q: "Is submitting an inquiry the same as booking?",
    a: "No. An inquiry is a request for a proposal. The KCC events team reviews availability and requirements, then responds with options. A booking is only confirmed through a signed agreement.",
  },
  {
    topic: "Events",
    q: "Can I see floor plans and detailed room capacities?",
    a: "Detailed floor plans, layout capacities and technical specifications are shared by the events team as part of your proposal, so figures reflect the configuration you need.",
  },
  {
    topic: "Hotel",
    q: "Is the hotel part of KCC?",
    a: "The Radisson Blu Hotel & Convention Centre, Kigali is connected to KCC and operated by Radisson. Room reservations, dining and leisure facilities are booked directly with the hotel.",
  },
];

/* ───────────────────────── Event-hosting services ───────────────────────── */

export const eventTypes = [
  { id: "conference", title: "Conferences & Summits", text: "Plenary in the Auditorium, parallel tracks in the halls, bilaterals in the meeting rooms — one building, one team." },
  { id: "corporate", title: "Corporate Meetings", text: "Board meetings, leadership retreats and product launches with discreet VIP hospitality." },
  { id: "exhibition", title: "Exhibitions & Trade Fairs", text: "Flexible pre-function space with movable walls for exhibitor halls and sponsor showcases." },
  { id: "gala", title: "Gala Dinners & Banquets", text: "Evening receptions and seated dinners, catered on site." },
  { id: "cultural", title: "Cultural Events", text: "Concerts and performances beneath the dome for audiences of more than 2,500." },
  { id: "hybrid", title: "Hybrid Events", text: "Streaming and remote-participation requirements are scoped with the technical team for each event." },
] as const;

export const services = [
  { title: "Event coordination", text: "A dedicated contact from first inquiry through to load-out." },
  { title: "Technical & audiovisual", text: "Every meeting room is equipped with state-of-the-art technology; production needs are scoped per event." },
  { title: "Catering", text: "Coffee breaks, working lunches, receptions and banquets prepared on site." },
  { title: "Hospitality", text: "VIP lounges, the Auditorium Club, Filini Restaurant and Piazza Bar." },
  { title: "Exhibition arrangements", text: "Space planning for exhibitors and sponsors within the pre-function areas." },
  { title: "Accommodation coordination", text: "Room blocks at the connected Radisson Blu and partner hotels across Kigali." },
] as const;
