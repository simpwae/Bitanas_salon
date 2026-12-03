import type { EventKey } from "@/data/booking";

/**
 * Date-lock availability logic — ported verbatim from the source script.
 * NOTE: statusFor() in the source is a deterministic hash of (date|event),
 * not a live availability feed. It is preserved exactly so the Next.js site
 * shows the same open/few/taken result for any given date + event.
 */
export type DateStatus = "open" | "few" | "taken";

export function isoOf(d: Date): string {
  return d.toISOString().slice(0, 10);
}

export function statusFor(dateStr: string, ev: EventKey): DateStatus {
  let h = 0;
  const s = dateStr + "|" + ev;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) >>> 0;
  }
  const r = h % 10;
  return r <= 4 ? "open" : r <= 7 ? "few" : "taken";
}

/** The source default Date Lock date: today + 21 days. */
export function defaultDlDate(): string {
  const def = new Date();
  def.setDate(def.getDate() + 21);
  return isoOf(def);
}
