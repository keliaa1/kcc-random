"use client";

import { useSyncExternalStore } from "react";
import { todayIso } from "@/lib/format";

const subscribe = () => () => {};

/** Today's date (yyyy-mm-dd) on the client; the server renders with `fallback`. */
export function useToday(fallback: string) {
  return useSyncExternalStore(subscribe, todayIso, () => fallback);
}
