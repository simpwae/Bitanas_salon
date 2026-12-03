/**
 * Occasion look board — ported verbatim from the source script's `LOOKS` object.
 * `key` is the bridal-price key used to price the look per branch.
 * Image files: the source embedded the same 10 photos repeatedly; each look's
 * file below is the exact photo the source used for that look.
 */
export type LookKey = "Baraat" | "Walima" | "Nikkah" | "Mehndi" | "Party" | "Eid";

export interface Look {
  img: string;
  alt: string;
  name: string;
  /** Key into Branch.bridal for the "makeup from" price. */
  priceKey: "Baraat" | "Walima" | "Nikkah" | "Mehndi" | "Party";
  line: string;
  makeup: string;
  hair: string;
  dupatta: string;
  mehndi: string;
  time: string;
  bookby: string;
}

export const LOOK_ORDER: LookKey[] = ["Baraat", "Walima", "Nikkah", "Mehndi", "Party", "Eid"];

export const LOOKS: Record<LookKey, Look> = {
  Baraat: {
    img: "/images/baraat-bride.jpg",
    alt: "Baraat bride in red and gold",
    name: "The Baraat Look",
    priceKey: "Baraat",
    line: "The full works. This is the look the whole album is built around — it has to last from the first photo to the rukhsati.",
    makeup: "Full bridal glam — long-wear base, smoked gold eyes, nude-rose lip",
    hair: "Structured bun or braid, tikka and set pinned in place",
    dupatta: "Heavy-border drape, pinned both sides and spray-checked",
    mehndi: "Full bridal hands — Rs. 700–2,000 by coverage",
    time: "2.5–3 hrs in the chair",
    bookby: "Lock 3–4 weeks ahead in shaadi season",
  },
  Walima: {
    img: "/images/after-occasion-makeup.jpg",
    alt: "Walima bride in pale mint and gold",
    name: "The Walima Look",
    priceKey: "Walima",
    line: "Softer than the Baraat, sharper than a party look. Pastels, daylight and a hundred family photos.",
    makeup: "Soft glam — luminous base, defined eyes, glossy lip",
    hair: "Loose waves or a half-up style, gajra on request",
    dupatta: "Light drape over one shoulder, single pin set",
    mehndi: "Mehndi-day design, refreshed — touch-ups from Rs. 700",
    time: "2–2.5 hrs in the chair",
    bookby: "Book it with your Baraat and save 10%",
  },
  Nikkah: {
    img: "/images/nikkah-bride.jpg",
    alt: "Nikkah bride with soft fresh makeup",
    name: "The Nikkah Look",
    priceKey: "Nikkah",
    line: "Fresh, soft and close-up friendly — the signing photos are the ones that stay on the wall.",
    makeup: "Skin-like base, pink tones, nothing heavy",
    hair: "Soft curls or a sleek low bun",
    dupatta: "Neat front drape, set for close-up photos",
    mehndi: "Simple motifs — from Rs. 700",
    time: "≈ 2 hrs in the chair",
    bookby: "1–2 weeks ahead is usually fine",
  },
  Mehndi: {
    img: "/images/mehndi-hands.jpg",
    alt: "Bridal mehndi across both hands",
    name: "The Mehndi Look",
    priceKey: "Mehndi",
    line: "Colour, music and dancing — this makeup is built to hold through all of it, and the design is the main event.",
    makeup: "Bright mehndi-day makeup, set to last the evening",
    hair: "Braids, paranda or loose curls with fresh flowers",
    dupatta: "Playful drape — movement first, pins second",
    mehndi: "Full designs — Rs. 700–2,000 by coverage",
    time: "1.5–2 hrs, plus design time",
    bookby: "Book it with your Baraat date",
  },
  Party: {
    img: "/images/party-makeup.jpg",
    alt: "Party makeup look with mirror",
    name: "The Party Look",
    priceKey: "Party",
    line: "Someone else's shaadi, your best face. Pick your tier — the price is agreed before we start.",
    makeup: "Party makeup — priced by tier, agreed up front",
    hair: "Hairstyle add-on available on every tier",
    dupatta: "Outfit draping help if you need it",
    mehndi: "Quick motifs — from Rs. 700",
    time: "45–60 min in the chair",
    bookby: "Same-week slots are usually open",
  },
  Eid: {
    img: "/images/hero-bride.jpg",
    alt: "Eid glam look in champagne tones",
    name: "The Eid Look",
    priceKey: "Party",
    line: "Chaand raat mehndi, Eid morning glam. The two busiest days of the year here — book them early.",
    makeup: "Fresh Eid glam — dewy base, defined eyes",
    hair: "Blowout or soft waves",
    dupatta: "Light setting for the day out",
    mehndi: "Chaand raat designs — from Rs. 700",
    time: "≈ 1 hr in the chair",
    bookby: "Chaand raat fills first — book ahead",
  },
};
