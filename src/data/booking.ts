import type { Branch } from "./branches";
import { fmt } from "@/lib/format";

/**
 * Booking data + logic — ported from the source script:
 * EVENT_LABEL, slotData(), and the build/bundle item builders.
 */
export type EventKey = "Baraat" | "Walima" | "Mehndi" | "Nikkah" | "Party";

export const EVENT_LABEL: Record<EventKey, string> = {
  Baraat: "Baraat makeup",
  Walima: "Walima makeup",
  Mehndi: "Mehndi makeup",
  Nikkah: "Nikkah makeup",
  Party: "Party makeup (from)",
};

export const EVENT_KEYS = Object.keys(EVENT_LABEL) as EventKey[];

export const DL_SLOTS = [
  { value: "11:00 am", label: "11am" },
  { value: "2:00 pm", label: "2pm" },
  { value: "4:00 pm", label: "4pm" },
  { value: "6:00 pm", label: "6pm" },
] as const;

export type WhenKey = "Today" | "Tomorrow" | "Weekend";

export interface SlotItem {
  t: string;
  svc: string;
  detail: string;
  price: string;
}

/** Ported from slotData() — party-makeup rows follow the active branch. */
export function slotData(branch: Branch): Record<WhenKey, SlotItem[]> {
  return {
    Today: [
      { t: "12:30 pm", svc: "Haircut + blow dry", detail: "Shoulder length", price: fmt(2500) },
      { t: "3:00 pm", svc: "Party makeup", detail: "Price agreed before we start", price: branch.partyRange },
      { t: "5:30 pm", svc: "Nail art", detail: "Design on all ten nails", price: "Rs. 500–1,000" },
    ],
    Tomorrow: [
      { t: "11:00 am", svc: "Keratin", detail: "Price set by your length", price: "Rs. 15,000–32,000" },
      { t: "1:30 pm", svc: "Full head colour", detail: "Strand check included", price: "Rs. 6,000–15,000" },
      { t: "4:00 pm", svc: "Hydra Facial", detail: "Basic", price: "Rs. 6,000" },
    ],
    Weekend: [
      { t: "Sat 11:30 am", svc: "Mehndi design", detail: "Both hands, front design", price: "Rs. 700–2,000" },
      { t: "Sat 2:00 pm", svc: "Hair Botox", detail: "Price set by your length", price: "Rs. 12,000–25,000" },
      { t: "Sun 12:00 pm", svc: "Party makeup", detail: "Price agreed before we start", price: branch.partyRange },
    ],
  };
}

/* ---------- Build My Look items (ported from buildItems()) ---------- */
export interface BuildItem {
  id: string;
  name: string;
  note: string;
  price: number;
  from: boolean;
  mins: number;
}

export function buildItems(branch: Branch): BuildItem[] {
  const bd = branch.bridal;
  return [
    { id: "cut", name: "Haircut + blow dry", note: "Shoulder length · Peshawar list", price: 2500, from: false, mins: 60 },
    { id: "colour", name: "Full head colour", note: "One shade, full head — by length & shade", price: 6000, from: true, mins: 120 },
    { id: "keratin", name: "Keratin treatment", note: "Smooth & straight — by length", price: 15000, from: true, mins: 210 },
    { id: "botox", name: "Hair Botox", note: "Deep repair and shine — by length", price: 12000, from: true, mins: 150 },
    { id: "hydra", name: "Hydra Facial", note: "Basic — Advance Rs. 8,000", price: 6000, from: false, mins: 60 },
    {
      id: "party",
      name: "Party makeup",
      note: branch.name === "Peshawar" ? "Rs. 5,000 · with hairstyle Rs. 6,000" : "Junior tier — Senior Rs. 5,000 · Signature Rs. 7,000",
      price: bd.Party,
      from: true,
      mins: 60,
    },
    { id: "nikkahM", name: "Nikkah makeup", note: "Soft, fresh, photo-friendly", price: bd.Nikkah, from: false, mins: 120 },
    { id: "baraatM", name: "Baraat makeup", note: "Makeup only — with services " + fmt(bd.BaraatSvc), price: bd.Baraat, from: false, mins: 180 },
    { id: "mehndiD", name: "Mehndi design", note: "Both hands, front design", price: 700, from: true, mins: 45 },
    { id: "nails", name: "Nail art", note: "Design on all ten nails", price: 500, from: true, mins: 40 },
  ];
}

/** Source default selection: buildSel = { party:true, mehndiD:true }. */
export const BUILD_DEFAULT_SEL: Record<string, boolean> = { party: true, mehndiD: true };

/* ---------- Bundle items (ported from bundleItems()) ---------- */
export interface BundleItem {
  id: string;
  ev: string;
  name: string;
  note: string;
  price: number;
}

export function bundleItems(branch: Branch): BundleItem[] {
  const bd = branch.bridal;
  return [
    { id: "mehndi", ev: "Mehndi", name: "Mehndi makeup", note: "Mehndi-day makeup & hair", price: bd.Mehndi },
    { id: "baraatSvc", ev: "Baraat", name: "Baraat makeup + services", note: "The " + fmt(bd.BaraatSvc) + " with-services package", price: bd.BaraatSvc },
    { id: "baraatOnly", ev: "Baraat", name: "Baraat makeup only", note: "The " + fmt(bd.Baraat) + " makeup-only option", price: bd.Baraat },
    { id: "walima", ev: "Walima", name: "Walima makeup", note: "Soft bridal glam, same artist", price: bd.Walima },
  ];
}

/** Source default selection: bundleSel = { mehndi:true, baraatSvc:true, walima:true }. */
export const BUNDLE_DEFAULT_SEL: Record<string, boolean> = { mehndi: true, baraatSvc: true, walima: true };
