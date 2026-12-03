/** Hair-length ladder — ported verbatim from the source script's `LADDER` array (same prices at both branches). */
export interface LadderLevel {
  name: string;
  keratin: number;
  botox: number;
  nano: number;
}

export const LADDER: LadderLevel[] = [
  { name: "Shoulder length", keratin: 15000, botox: 12000, nano: 18000 },
  { name: "Below-shoulder length", keratin: 20000, botox: 15000, nano: 22000 },
  { name: "Mid-back length", keratin: 25000, botox: 20000, nano: 28000 },
  { name: "Waist length", keratin: 30000, botox: 23000, nano: 32000 },
  { name: "Longer than waist", keratin: 32000, botox: 25000, nano: 35000 },
];

/** Button labels + sub-labels from the source markup. */
export const LADDER_BUTTONS = [
  { label: "Shoulder", sub: "above the shoulder blades" },
  { label: "Below shoulder", sub: "just past the shoulders" },
  { label: "Mid-back", sub: "bra-strap length" },
  { label: "Waist", sub: "touches the waist" },
  { label: "Longer", sub: "past the waist" },
] as const;

export const TREATMENTS = [
  { key: "keratin", name: "Keratin", blurb: "Smooth, straight, frizz gone · 3–4 hrs" },
  { key: "botox", name: "Hair Botox", blurb: "Deep repair and shine · 2.5 hrs" },
  { key: "nano", name: "Nanoplastia", blurb: "Straightening without formaldehyde" },
] as const;
