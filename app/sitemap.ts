import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { venues } from "@/content/venues";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/about", "/venues", "/host-an-event", "/events", "/hospitality", "/visit", "/gallery", "/news", "/news/fact-sheet", "/contact", "/credits"];
  return [
    ...routes.map((r) => ({ url: `${site.url}${r}`, changeFrequency: "monthly" as const, priority: r === "" ? 1 : 0.7 })),
    ...venues.map((v) => ({ url: `${site.url}/venues/${v.slug}`, changeFrequency: "monthly" as const, priority: 0.6 })),
  ];
}
