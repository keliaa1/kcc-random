/**
 * Content access layer.
 *
 * Pages call only these functions. Today they read typed local modules; to move to
 * Sanity or Payload, re-implement each function as a CMS query returning the same
 * types from `lib/types.ts`. No component needs to change.
 */
import { events } from "@/content/events";
import { media } from "@/content/media";
import { venues } from "@/content/venues";
import { articles, faqs } from "@/content/editorial";
import type { MediaAsset, MediaCategory } from "@/lib/types";

export async function getVenues() {
  return venues;
}

export async function getVenue(slug: string) {
  return venues.find((v) => v.slug === slug) ?? null;
}

export async function getEvents() {
  return [...events].sort((a, b) => b.start.localeCompare(a.start));
}

export async function getArticles() {
  return articles;
}

export async function getFaqs() {
  return faqs;
}

export function getMedia(id: string): MediaAsset {
  const m = media[id];
  if (!m) throw new Error(`Unknown media id: ${id}`);
  return m;
}

export function getMediaByCategory(category?: MediaCategory) {
  const all = Object.values(media);
  return category ? all.filter((m) => m.category === category) : all;
}
