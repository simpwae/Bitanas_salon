/** Ported verbatim from the source script: fmt / fmtDate / fmtTime. */
export function fmt(n: number): string {
  return "Rs. " + n.toLocaleString("en-PK");
}

export function fmtDate(d: Date): string {
  return d.toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Parse a yyyy-mm-dd date-input value the way the source did (local noon). */
export function parseInputDate(value: string): Date {
  return new Date(value + "T12:00:00");
}

export function fmtTime(mins: number): string {
  if (mins < 60) return mins + " min";
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h + (h === 1 ? " hr" : " hrs") + (m ? " " + m + " min" : "");
}
