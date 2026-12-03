/** Ported from the source script: waLink(msg) — built against the active branch's number. */
export function waLink(waNumber: string, msg: string): string {
  return "https://wa.me/" + waNumber + "?text=" + encodeURIComponent(msg);
}
