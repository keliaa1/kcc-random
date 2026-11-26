import type { KccEvent } from "@/lib/types";

/**
 * Only events with a public source are listed. KCC-organised programming can be
 * added with `organiser: "kcc"`; the UI distinguishes it automatically.
 */
export const events: KccEvent[] = [
  {
    slug: "eapce-2027",
    title: "12th East African Petroleum Conference & Exhibition (EAPCE'27)",
    organiser: "third-party",
    organiserName: "East African Community Partner States",
    category: "Exhibition",
    start: "2027-03-09",
    end: "2027-03-11",
    precision: "day",
    summary:
      "The region's flagship petroleum conference and exhibition comes to Kigali, gathering governments, investors and energy companies from across East Africa.",
    imageId: "dome-day",
    link: {
      label: "Coverage in The New Times",
      url: "https://www.newtimes.co.rw/article/37952/news/featured/rwanda-to-host-12th-east-african-petroleum-conference-and-exhibition-in-2027",
    },
    sources: [
      {
        label: "The New Times",
        url: "https://www.newtimes.co.rw/article/37952/news/featured/rwanda-to-host-12th-east-african-petroleum-conference-and-exhibition-in-2027",
      },
      { label: "AllAfrica", url: "https://allafrica.com/stories/202608060046.html" },
    ],
  },
  {
    slug: "icca-congress-2027",
    title: "ICCA Congress 2027",
    organiser: "third-party",
    organiserName: "International Congress and Convention Association",
    category: "Congress",
    start: "2027-10-24",
    end: "2027-10-27",
    precision: "day",
    venueNote: "Host city Kigali — venue to be announced by the organiser",
    summary:
      "The global meetings industry's annual congress returns to Africa, with Kigali confirmed as host city.",
    imageId: "kigali-dusk",
    link: { label: "Coverage in Tourism Update", url: "https://www.tourismupdate.com/article/kigali-to-host-icca-congress-2027" },
    sources: [
      { label: "Tourism Update", url: "https://www.tourismupdate.com/article/kigali-to-host-icca-congress-2027" },
      {
        label: "Kongres Magazine",
        url: "https://kongres-magazine.eu/2026/01/icca-to-bring-its-world-renowned-congress-to-rwanda-and-oman/",
      },
    ],
  },
  {
    slug: "africa-food-systems-forum-2024",
    title: "Africa Food Systems Forum 2024",
    organiser: "third-party",
    organiserName: "AGRA & partners",
    category: "Forum",
    start: "2024-09-02",
    end: "2024-09-06",
    precision: "day",
    summary:
      "Africa's leading platform on agriculture and food systems convened leaders, farmers' organisations and investors in Kigali.",
    imageId: "afsf-2024",
    sources: [
      {
        label: "Wikimedia Commons (AGRA)",
        url: "https://commons.wikimedia.org/wiki/File:H.E._Hailemariam_Dessalegn_delivering_welcoming_speech_at_the_Africa_Food_Systems_Forum_2024_in_Kigali,_Rwanda,_2_September_2024.jpg",
      },
    ],
  },
  {
    slug: "wttc-global-summit-2023",
    title: "WTTC Global Summit 2023",
    organiser: "third-party",
    organiserName: "World Travel & Tourism Council",
    category: "Summit",
    start: "2023-11-01",
    end: "2023-11-03",
    precision: "day",
    summary:
      "The world's foremost travel and tourism leaders gathered at KCC.",
    imageId: "auditorium-summit",
    sources: [{ label: "Wikimedia Commons — WTTC Global Summit 2023", url: "https://commons.wikimedia.org/wiki/Category:WTTC_Global_Summit_2023" }],
  },
  {
    slug: "mwc-kigali-2023",
    title: "MWC Kigali 2023",
    organiser: "third-party",
    organiserName: "GSMA",
    category: "Technology",
    start: "2023-10-01",
    precision: "month",
    summary: "GSMA's Mobile World Congress brought Africa's connectivity and digital-economy leaders to KCC.",
    sources: [{ label: "Wikimedia Commons", url: "https://commons.wikimedia.org/wiki/File:Musindi250_at_MWC2023.jpg" }],
  },
  {
    slug: "iclr-2023",
    title: "International Conference on Learning Representations (ICLR 2023)",
    organiser: "third-party",
    organiserName: "ICLR",
    category: "Conference",
    start: "2023-05-01",
    precision: "month",
    summary:
      "One of the world's leading artificial-intelligence research conferences, hosted in Kigali.",
    sources: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kigali_Convention_Centre" }],
  },
  {
    slug: "chogm-2022",
    title: "Commonwealth Heads of Government Meeting (CHOGM 2022)",
    organiser: "third-party",
    organiserName: "The Commonwealth",
    category: "Summit",
    start: "2022-06-01",
    precision: "month",
    summary: "Leaders of the Commonwealth's member nations met in Kigali, with KCC at the centre of the summit.",
    imageId: "chogm-2022",
    sources: [
      { label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kigali_Convention_Centre" },
      {
        label: "Wikimedia Commons (No 10 Downing Street)",
        url: "https://commons.wikimedia.org/wiki/File:Prime_Minister_Boris_Johnson_attends_CHOGM_2022_(52169710654).jpg",
      },
    ],
  },
  {
    slug: "transform-africa-2017",
    title: "Transform Africa Summit 2017",
    organiser: "third-party",
    organiserName: "Smart Africa",
    category: "Technology",
    start: "2017-05-01",
    precision: "month",
    summary: "Africa's digital-transformation summit gathered policymakers and technology leaders at KCC.",
    sources: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kigali_Convention_Centre" }],
  },
  {
    slug: "mop28-kigali-amendment-2016",
    title: "28th Meeting of the Parties to the Montreal Protocol",
    organiser: "third-party",
    organiserName: "UN Environment Programme",
    category: "Summit",
    start: "2016-10-01",
    precision: "month",
    summary:
      "Nearly 200 nations adopted the Kigali Amendment to phase down HFCs — an agreement that carries the city's name.",
    imageId: "auditorium-mop28",
    sources: [
      {
        label: "Wikimedia Commons (U.S. Department of State)",
        url: "https://commons.wikimedia.org/wiki/File:Secretary_Kerry_Delivers_Remarks_About_the_Montreal_Protocol_in_Kigali_(30319892865).jpg",
      },
    ],
  },
  {
    slug: "african-union-summit-2016",
    title: "27th African Union Summit",
    organiser: "third-party",
    organiserName: "African Union",
    category: "Summit",
    start: "2016-07-01",
    precision: "month",
    summary: "African heads of state convened in Kigali — the summit that marked KCC's arrival on the world stage.",
    sources: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kigali_Convention_Centre" }],
  },
  {
    slug: "wef-africa-2016",
    title: "World Economic Forum on Africa 2016",
    organiser: "third-party",
    organiserName: "World Economic Forum",
    category: "Forum",
    start: "2016-05-01",
    precision: "month",
    summary: "The World Economic Forum's regional meeting on Africa was held in Kigali in 2016.",
    sources: [{ label: "Wikipedia", url: "https://en.wikipedia.org/wiki/Kigali_Convention_Centre" }],
  },
];
