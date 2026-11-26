import type { MediaAsset, MediaCategory } from "@/lib/types";

/**
 * Image asset register — single source of truth for every photograph on the site.
 * All images are from Wikimedia Commons under the stated licence, downloaded into
 * /public/assets (resized; served as WebP/AVIF by next/image). Attribution is shown
 * on-image and on /credits. CC BY-SA adaptations are shared under the same licence.
 */

const L = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "Public domain": "https://en.wikipedia.org/wiki/Public_domain",
  "CC BY 2.0": "https://creativecommons.org/licenses/by/2.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
} as const;

type Lic = keyof typeof L;
const C = "https://commons.wikimedia.org/wiki/File:";

function m(
  id: string,
  w: number,
  h: number,
  category: MediaCategory,
  alt: string,
  credit: string,
  license: Lic,
  file: string,
  extra: Partial<MediaAsset> = {},
): MediaAsset {
  return { id, src: `/assets/${id}.jpg`, width: w, height: h, category, alt, credit, license, licenseUrl: L[license], sourceUrl: C + file, ...extra };
}

const WTTC = "World Travel & Tourism Council";
const DOS = "U.S. Department of State";

const list: MediaAsset[] = [
  // ── Architecture ───────────────────────────────────────────
  m("dome-garden", 2400, 1080, "architecture", "The KCC dome and the basket-woven façade of the Radisson Blu hotel seen across landscaped gardens", "Mudahunga Innocent", "CC BY-SA 4.0", "KCC_Wallpaper_by_Mudahunga.jpg", { sourceUrl: "https://en.wikipedia.org/wiki/File:KCC_Wallpaper_by_Mudahunga.jpg", caption: "The dome and the woven hotel façade from the gardens", focus: "62% 50%" }),
  m("dome-night", 1920, 2370, "architecture", "The KCC dome illuminated at night in bands of blue, gold and green", "BalukuBrian", "CC BY-SA 4.0", "Kigali_Convention_Centre_Night_View.jpg", { sourceUrl: "https://en.wikipedia.org/wiki/File:Kigali_Convention_Centre_Night_View.jpg", caption: "After dark the dome's rings glow in changing colours", focus: "50% 32%" }),
  m("dome-dusk", 1920, 1259, "architecture", "Kigali Convention Centre at dusk, the dome lit in blue, gold and green above the illuminated entrance", "Jim Joel", "CC BY-SA 4.0", "Kigali_Convention_center,_Rwanda.jpg", { caption: "Dusk at the Kimihurura Roundabout", focus: "45% 50%" }),
  m("fountain-night", 1920, 1282, "architecture", "Fountain jets arching in front of the illuminated KCC dome and the hotel at night", "IGANZE", "CC0", "Kigali_Convention_Center.jpg", { caption: "The forecourt fountains at night" }),
  m("aerial", 1920, 1280, "architecture", "Aerial view of the KCC complex: the dome, the curved Radisson Blu hotel, gardens and car parks, with Kigali's hills beyond", "Emmanuel Kwizera", "CC BY-SA 4.0", "An_aerial_of_Kigali_Convention_Center_on_June_19,_2019._Photo_by_Emmanuel_Kwizera.jpg", { caption: "The complex from the air, June 2019", focus: "50% 40%" }),
  m("dome-day", 1800, 2400, "architecture", "The ribbed silver dome of KCC against a pale sky", "Schlawgclart", "CC0", "Kigali_convention_centre.jpg", { caption: "Overhanging rings narrow toward the crown", focus: "50% 30%" }),
  m("dome-lawn", 1350, 2400, "architecture", "The dome rising above a sloping lawn and palms", "BalukuBrian", "CC BY-SA 4.0", "Kigali_Convention_Center_02.jpg", { sourceUrl: "https://en.wikipedia.org/wiki/File:Kigali_Convention_Center_02.jpg", caption: "The dome from the lawns", focus: "50% 25%" }),
  m("dome-construction", 1920, 1440, "architecture", "The dome under construction with a tower crane, seen across Kigali rooftops", "leesean", "CC BY-SA 2.0", "Kigali_Convention_Centre_dome_under_construction.jpg", { caption: "The dome under construction" }),
  m("dome-green", 1920, 1440, "kigali", "The KCC dome emerging above tropical trees and a row of flags in the rainy season", "UWIMPUHWE Va", "CC BY 4.0", "Kigali_photo_in_the_rain.jpg", { caption: "Rainy season greenery around the dome" }),
  // ── Hospitality ─────────────────────────────────────────────
  m("hotel-weave", 1920, 1190, "hospitality", "The Radisson Blu hotel wrapped in vertical ribbons of pink, orange, yellow and green above flowering gardens", "Mudahunga Innocent", "CC BY-SA 4.0", "KCC_Wallpaper_by_Mudahunga.jpg", { sourceUrl: "https://en.wikipedia.org/wiki/File:KCC_Wallpaper_by_Mudahunga.jpg", caption: "The woven façade of the Radisson Blu (crop)", focus: "50% 30%" }),
  m("hotel-facade", 1920, 1280, "hospitality", "The Radisson Blu hotel's colourful ribbon façade behind a sculpture and fountain", "UWIMPUHWE Va", "CC BY-SA 4.0", "KCC_umukecuru.jpg", { caption: "The basket-inspired façade of the Radisson Blu", focus: "50% 45%" }),
  m("dining-lunch", 1920, 1280, "hospitality", "Delegates at lunch in a bright dining room with copper pendant lights", WTTC, "CC BY 2.0", "Day_1_-_November_01,_2023_GS_Rwanda_(53301925167).jpg", { caption: "Delegate lunch during the WTTC Global Summit, 2023" }),
  m("dining-buffet", 1920, 1280, "hospitality", "A long buffet counter beneath copper pendant lamps with diners seated beyond", WTTC, "CC BY 2.0", "Day_1_-_November_01,_2023_GS_Rwanda_(53302784886).jpg", { caption: "Catering for summit delegates, 2023" }),
  m("dining-hall", 1920, 1280, "hospitality", "Guests dining at round tables beside tall windows and warm-toned curtains", WTTC, "CC BY 2.0", "Day_1_-_November_01,_2023_GS_Rwanda_(53301925257).jpg", { caption: "Lunch service, WTTC Global Summit 2023" }),
  // ── Spaces ─────────────────────────────────────────────────
  m("auditorium-summit", 1920, 1282, "spaces", "The Auditorium filled with delegates beneath its circular ceiling and ring chandelier, the stage lit in green", WTTC, "CC BY 2.0", "Day_2_-_November_02_2023_GS_Rwanda_(53305535177).jpg", { caption: "The Auditorium during the WTTC Global Summit, 2023" }),
  m("auditorium-plenary", 1920, 1282, "spaces", "Rows of delegates in the Auditorium facing a curved stage and screens", WTTC, "CC BY 2.0", "Day_2_-_November_02_2023_GS_Rwanda_(53306465311).jpg", { caption: "Plenary in the Auditorium, 2023" }),
  m("auditorium-session", 1920, 1282, "conferences", "Wide view of the Auditorium's raked seating and ring chandelier during a plenary", WTTC, "CC BY 2.0", "Day_2_-_November_02_2023_GS_Rwanda_(53306826524).jpg", { caption: "A plenary session under the ring chandelier" }),
  m("auditorium-mop28", 1920, 1280, "conferences", "A plenary hall with a timber-slatted circular ceiling, ring chandelier and delegates at long desks with country placards", DOS, "Public domain", "Secretary_Kerry_Delivers_Remarks_About_the_Montreal_Protocol_in_Kigali_(30203999722).jpg", { sourceUrl: "https://en.wikipedia.org/wiki/File:Secretary_Kerry_Delivers_Remarks_About_the_Montreal_Protocol_in_Kigali_(30203999722).jpg", caption: "Plenary of the 28th Meeting of the Parties to the Montreal Protocol, October 2016" }),
  m("auditorium-podium", 1920, 1280, "conferences", "A speaker at the podium before a backdrop reading 28th Meeting of the Parties to the Montreal Protocol, Kigali 2016", DOS, "Public domain", "Secretary_Kerry_Delivers_Remarks_About_the_Montreal_Protocol_in_Kigali_(30319892865).jpg", { caption: "Montreal Protocol meeting, Kigali, October 2016" }),
  m("auditorium-stage", 2400, 1600, "spaces", "A speaker crossing the stage toward the podium at the Montreal Protocol meeting", DOS, "Public domain", "Secretary_Kerry_Takes_the_Stage_to_Speak_About_the_Montreal_Protocol_in_Kigali_(29689548324).jpg", { caption: "Stage and podium, October 2016" }),
  m("kcc-entrance", 1920, 1280, "spaces", "The Convention Centre entrance with summit welcome banners, the dome rising behind", WTTC, "CC BY 2.0", "Day_1_-_November_01,_2023_GS_Rwanda_(53303028688).jpg", { sourceUrl: "https://en.wikipedia.org/wiki/File:Day_1_-_November_01,_2023_GS_Rwanda_(53303028688).jpg", caption: "The main entrance, dressed for the WTTC Global Summit" }),
  m("arrival-canopy", 2400, 1600, "spaces", "Curved white arches and a covered drop-off canopy at the KCC entrance", WTTC, "CC BY 2.0", "Day_1_-_November_01,_2023_GS_Rwanda_(53302785456).jpg", { caption: "Arrival canopy and drop-off" }),
  m("arrival-walkway", 1920, 1280, "spaces", "A covered walkway lined with plants and summit banners leading to the venue", WTTC, "CC BY 2.0", "Day_1_-_November_01,_2023_GS_Rwanda_(53303265055).jpg", { caption: "The covered delegate walkway" }),
  m("parking", 1920, 1080, "spaces", "Tree-lined car park within the KCC compound", "BalukuBrian", "CC BY-SA 4.0", "Kigali_Convention_Center_outside_parking_and_compound.jpg", { caption: "On-site parking within the compound" }),
  // ── Events ─────────────────────────────────────────────────
  m("performance", 1920, 1280, "events", "A Rwandan dancer performing on stage before a projected landscape of hills", WTTC, "CC BY 2.0", "Day_2_-_November_02_2023_GS_Rwanda_(53306716604).jpg", { caption: "Rwandan dance on the Auditorium stage, 2023", focus: "50% 35%" }),
  m("afsf-2024", 1920, 1080, "events", "A packed hall with a speaker on stage at the Africa Food Systems Forum", "AGRA", "Public domain", "H.E._Hailemariam_Dessalegn_delivering_welcoming_speech_at_the_Africa_Food_Systems_Forum_2024_in_Kigali,_Rwanda,_2_September_2024.jpg", { caption: "Africa Food Systems Forum, September 2024" }),
  m("chogm-2022", 1920, 1309, "events", "Delegates in conversation at the Commonwealth Heads of Government Meeting 2022", "Andrew Parsons / No 10 Downing Street", "CC BY 2.0", "Prime_Minister_Boris_Johnson_attends_CHOGM_2022_(52169710654).jpg", { caption: "CHOGM, Kigali, June 2022", focus: "50% 25%" }),
  // ── Kigali ─────────────────────────────────────────────────
  m("kigali-skyline", 1920, 910, "kigali", "Downtown Kigali's towers seen across green hills from Kimihurura", "Honeybarger", "CC BY-SA 4.0", "Kigali_skyline.jpg", { caption: "Downtown Kigali from Kimihurura" }),
  m("kigali-dusk", 1920, 1280, "kigali", "Kigali's hills and city lights at dusk under a rising moon", "Adrien K", "CC BY 2.0", "Kigali2018.jpg", { caption: "Kigali at dusk" }),
  m("kigali-night", 1920, 1836, "kigali", "Kigali's city centre glittering at night across the hills", "Rwejo", "CC BY-SA 4.0", "KIGALI_NIGHT.jpg", { caption: "Kigali by night" }),
  m("kigali-view", 1920, 1440, "kigali", "A hillside of Kigali homes with the city centre's towers beyond", "Zenith4237", "CC BY-SA 4.0", "View_on_Kigali_(02).jpg", { caption: "Kigali from Gisozi" }),
  m("rwanda-hills", 1920, 1440, "kigali", "Green hillside vegetation overlooking the hills of Kigali", "Juliana Abude-Aribo", "CC BY-SA 4.0", "Hills_of_Rwanda_03.jpg", { caption: "The land of a thousand hills" }),
  m("kigali-downtown", 1920, 1280, "kigali", "Downtown Kigali's skyline rising above papyrus wetland", "Lemurbaby", "CC BY-SA 3.0", "Downtown_Kigali_and_papyrus_marsh_October_2012.JPG", { caption: "Downtown Kigali and papyrus marsh" }),
];

export const media: Record<string, MediaAsset> = Object.fromEntries(list.map((x) => [x.id, x]));

export const galleryCategories: { id: MediaCategory; label: string }[] = [
  { id: "architecture", label: "Architecture" },
  { id: "events", label: "Events" },
  { id: "conferences", label: "Conferences" },
  { id: "spaces", label: "Spaces" },
  { id: "hospitality", label: "Hospitality" },
  { id: "kigali", label: "Kigali" },
];
