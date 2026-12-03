/**
 * Price-card content for #prices. Static lines are verbatim from the source
 * markup; branch-varying prices/lines come from src/data/branches.ts and are
 * rendered by the Prices component (the source updated them in renderBranch()).
 * Image assignments match the photo the source used on each card.
 */
export interface PriceCardStatic {
  id: string;
  img: string;
  alt: string;
  tag: string;
  title: string;
  duration: string;
  feature?: boolean;
}

export const PRICE_CARDS: Record<string, PriceCardStatic> = {
  baraat: { id: "baraat", img: "/images/baraat-bride.jpg", alt: "Baraat bride", tag: "Most booked", title: "Baraat Makeup", duration: "⏱ 2.5–3 hrs", feature: true },
  walima: { id: "walima", img: "/images/after-occasion-makeup.jpg", alt: "Walima bride in pale mint", tag: "Walima", title: "Walima Makeup", duration: "⏱ 2–2.5 hrs" },
  nikkah: { id: "nikkah", img: "/images/nikkah-bride.jpg", alt: "Nikkah bride, soft makeup", tag: "Nikkah", title: "Nikkah Makeup", duration: "⏱ 2 hrs" },
  mehndi: { id: "mehndi", img: "/images/mehndi-hands.jpg", alt: "Bridal mehndi covering both hands", tag: "Mehndi day", title: "Mehndi Makeup + Design", duration: "⏱ 1.5–2 hrs" },
  party: { id: "party", img: "/images/party-makeup.jpg", alt: "Party makeup look", tag: "Party", title: "Party Makeup", duration: "⏱ 45–60 min" },
  cut: { id: "cut", img: "/images/hair-colour.jpg", alt: "Fresh hair colour, back view", tag: "Hair", title: "Cut & Colour", duration: "⏱ 45 min – 3 hrs" },
  keratin: { id: "keratin", img: "/images/keratin-hair.jpg", alt: "Straight glossy hair after keratin", tag: "Treatments", title: "Keratin & Hair Botox", duration: "⏱ 2.5–4 hrs" },
  nails: { id: "nails", img: "/images/nail-art.jpg", alt: "Nail art in progress", tag: "Nails", title: "Nail Art", duration: "⏱ 30–45 min" },
  mehndiOnly: { id: "mehndiOnly", img: "/images/hero-bride.jpg", alt: "Finished occasion look in champagne tones", tag: "Add-on", title: "Mehndi Design Only", duration: "⏱ 30–90 min" },
  hydra: { id: "hydra", img: "/images/party-makeup.jpg", alt: "Finished occasion makeup, close up", tag: "Skin & lashes", title: "Hydra Facial & Lashes", duration: "⏱ 45–90 min" },
};
