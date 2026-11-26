/** Shared (client + server) inquiry schema and validation. No dependencies. */

export const EVENT_TYPES = [
  "Conference / summit",
  "Corporate meeting",
  "Exhibition / trade fair",
  "Gala dinner / banquet",
  "Cultural event / performance",
  "Hybrid event",
  "Other",
] as const;

export const SERVICES = [
  "Event coordination",
  "Technical & audiovisual",
  "Catering",
  "VIP hospitality",
  "Exhibition arrangements",
  "Accommodation coordination",
  "Interpretation",
  "Streaming / hybrid production",
] as const;

export const DEPARTMENTS = [
  { id: "general", label: "General inquiries" },
  { id: "events", label: "Event booking inquiries" },
  { id: "sales", label: "Sales & partnerships" },
  { id: "media", label: "Media inquiries" },
] as const;

export type EventInquiry = {
  kind: "event";
  organization: string;
  contactName: string;
  email: string;
  phone: string;
  eventType: string;
  attendees: string;
  venue: string;
  date: string;
  flexibleDates: boolean;
  duration: string;
  services: string[];
  requirements: string;
  consent: boolean;
  /** honeypot — must stay empty */
  website?: string;
};

export type ContactMessage = {
  kind: "contact";
  department: string;
  name: string;
  email: string;
  organization: string;
  subject: string;
  message: string;
  consent: boolean;
  website?: string;
};

export type Inquiry = EventInquiry | ContactMessage;
export type Errors = Partial<Record<string, string>>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+()\d\s.-]{7,20}$/;

const req = (v: unknown) => typeof v === "string" && v.trim().length > 0;

export function validateEventStep(d: Partial<EventInquiry>, step: number): Errors {
  const e: Errors = {};
  if (step === 0) {
    if (!req(d.organization)) e.organization = "Please tell us your organisation.";
    if (!req(d.contactName)) e.contactName = "Please add a contact name.";
    if (!req(d.email) || !EMAIL.test(d.email!.trim())) e.email = "Please enter a valid email address.";
    if (!req(d.phone) || !PHONE.test(d.phone!.trim())) e.phone = "Please enter a telephone number, including country code.";
  }
  if (step === 1) {
    if (!req(d.eventType)) e.eventType = "Please choose an event type.";
    const n = Number(d.attendees);
    if (!req(d.attendees) || !Number.isFinite(n) || n < 1 || n > 100000) e.attendees = "Please estimate the number of attendees.";
    if (!req(d.date)) e.date = "Please propose a date (it can be flexible).";
    if (!req(d.duration)) e.duration = "Please indicate the duration.";
  }
  if (step === 2) {
    if ((d.requirements ?? "").length > 4000) e.requirements = "Please keep this under 4,000 characters.";
    if (!d.consent) e.consent = "Please confirm we may use these details to respond.";
  }
  return e;
}

export function validateInquiry(d: Inquiry): Errors {
  if (d.kind === "event") {
    return { ...validateEventStep(d, 0), ...validateEventStep(d, 1), ...validateEventStep(d, 2) };
  }
  const e: Errors = {};
  if (!DEPARTMENTS.some((x) => x.id === d.department)) e.department = "Please choose who you'd like to reach.";
  if (!req(d.name)) e.name = "Please add your name.";
  if (!req(d.email) || !EMAIL.test(d.email.trim())) e.email = "Please enter a valid email address.";
  if (!req(d.subject)) e.subject = "Please add a subject.";
  if (!req(d.message) || d.message.trim().length < 10) e.message = "Please write a short message.";
  if (d.message && d.message.length > 4000) e.message = "Please keep this under 4,000 characters.";
  if (!d.consent) e.consent = "Please confirm we may use these details to respond.";
  return e;
}
