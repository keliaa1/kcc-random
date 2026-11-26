import type { KccEvent } from "@/lib/types";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const SHORT = MONTHS.map((m) => m.slice(0, 3));

function parts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { y, m: m - 1, d };
}

/** Deterministic (timezone-independent) date formatting for SSR + hydration. */
export function formatEventDate(e: Pick<KccEvent, "start" | "end" | "precision">) {
  const s = parts(e.start);
  if (e.precision === "month") return `${MONTHS[s.m]} ${s.y}`;
  if (!e.end) return `${s.d} ${MONTHS[s.m]} ${s.y}`;
  const t = parts(e.end);
  if (s.y === t.y && s.m === t.m) return `${s.d}–${t.d} ${MONTHS[s.m]} ${s.y}`;
  if (s.y === t.y) return `${s.d} ${SHORT[s.m]} – ${t.d} ${SHORT[t.m]} ${s.y}`;
  return `${s.d} ${SHORT[s.m]} ${s.y} – ${t.d} ${SHORT[t.m]} ${t.y}`;
}

export function eventBadge(e: Pick<KccEvent, "start" | "precision">) {
  const s = parts(e.start);
  return { day: e.precision === "day" ? String(s.d).padStart(2, "0") : SHORT[s.m], month: e.precision === "day" ? SHORT[s.m] : "", year: String(s.y) };
}

/** yyyy-mm or yyyy-mm-dd → "6 August 2026" / "January 2026" */
export function formatArticleDate(iso?: string) {
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  return d ? `${d} ${MONTHS[m - 1]} ${y}` : `${MONTHS[m - 1]} ${y}`;
}

/** Whether an event has finished, relative to `today` (yyyy-mm-dd). */
export function isPast(e: Pick<KccEvent, "start" | "end" | "precision">, today: string) {
  const end = e.end ?? e.start;
  if (e.precision === "month") return end.slice(0, 7) < today.slice(0, 7);
  return end < today;
}

export function todayIso() {
  const n = new Date();
  return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, "0")}-${String(n.getDate()).padStart(2, "0")}`;
}
