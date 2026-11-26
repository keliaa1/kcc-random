/**
 * Content model.
 *
 * Every type here maps 1:1 to a future CMS document type (Sanity / Payload).
 * Presentation components only ever receive these shapes, via `lib/content.ts`.
 */

/** How confident we are in a published fact. Drives UI source notes. */
export type Verification = "verified" | "reported" | "tbc";

export interface SourceRef {
  label: string;
  url: string;
}

export type MediaCategory =
  | "architecture"
  | "events"
  | "conferences"
  | "spaces"
  | "hospitality"
  | "kigali";

export interface MediaAsset {
  id: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption?: string;
  category: MediaCategory;
  credit: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
  /** Focal point for object-position, e.g. "50% 40%". */
  focus?: string;
}

export interface CapacityFigure {
  label: string;
  value: string;
  status: Verification;
  source?: SourceRef;
}

export type VenueKind =
  | "auditorium"
  | "conference-hall"
  | "meeting-room"
  | "exhibition"
  | "lounge";

export type EventFormat =
  | "plenary"
  | "conference"
  | "meeting"
  | "exhibition"
  | "banquet"
  | "reception"
  | "concert";

export interface Venue {
  slug: string;
  name: string;
  kind: VenueKind;
  kicker: string;
  summary: string;
  description: string[];
  /** Range used by the venue finder. null = not published. */
  guests: { min: number | null; max: number | null; status: Verification };
  formats: EventFormat[];
  capacities: CapacityFigure[];
  features: string[];
  /** Specification fields that are not yet published by KCC. */
  onRequest: string[];
  imageIds: string[];
  sources: SourceRef[];
}

export type EventOrganiser = "kcc" | "third-party";
export type EventCategory =
  | "Summit"
  | "Conference"
  | "Congress"
  | "Exhibition"
  | "Forum"
  | "Technology";

export interface KccEvent {
  slug: string;
  title: string;
  organiser: EventOrganiser;
  organiserName: string;
  category: EventCategory;
  /** ISO dates (yyyy-mm-dd). For month-only precision use day 01 and set `precision`. */
  start: string;
  end?: string;
  precision: "day" | "month";
  venueNote?: string;
  summary: string;
  imageId?: string;
  link?: SourceRef;
  sources: SourceRef[];
}

export interface Article {
  slug: string;
  title: string;
  publisher: string;
  kind: "Media coverage" | "Event highlight" | "Announcement";
  date?: string;
  url: string;
  excerpt: string;
}

export interface Faq {
  q: string;
  a: string;
  topic: "Visiting" | "Events" | "Delegates" | "Hotel";
}

export interface Milestone {
  year: string;
  title: string;
  text: string;
  status: Verification;
}
