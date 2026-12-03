/**
 * Branch data — ported verbatim from the source script's `BR` object and the
 * branch cards in the #branches section. Prices differ per branch; the branch
 * switch re-renders every price on the page, exactly as in the source.
 */
export type BranchName = "Peshawar" | "Islamabad";

export interface BridalPrices {
  Baraat: number;
  BaraatSvc: number;
  Walima: number;
  Mehndi: number;
  Nikkah: number;
  Party: number;
}

export interface Branch {
  name: BranchName;
  wa: string;
  tel: string;
  telDisplay: string;
  address: string;
  shortArea: string;
  bridal: BridalPrices;
  partyRange: string;
  partyCard: string;
  note: string;
  /** HTML strings — the source set these with innerHTML, markup included. */
  baraatInc1: string;
  baraatInc2: string;
  partyInc1: string;
  partyInc2: string;
  partyWa: string;
  cutPrice: string;
  cutLine: string;
}

export const BRANCHES: Record<BranchName, Branch> = {
  Peshawar: {
    name: "Peshawar",
    wa: "923709931504",
    tel: "+923709931504",
    telDisplay: "0370 993 1504",
    address: "Flat 6, Block B, Zangal Market, Sector F8, Phase 6, Hayatabad, Peshawar",
    shortArea: "Hayatabad",
    bridal: { Baraat: 30000, BaraatSvc: 45000, Walima: 25000, Mehndi: 15000, Nikkah: 20000, Party: 5000 },
    partyRange: "Rs. 5,000–6,000",
    partyCard: "Rs. 5,000",
    note: "Showing Peshawar prices. Baraat with services (Rs. 45,000) includes Bridal Glow Facial, whitening mani/pedi, head massage with protein treatment, haircut, full arms + full legs wax, eyebrows and face wax/threading.",
    baraatInc1: "<b>Included:</b>&nbsp;full bridal makeup, hairstyling, dupatta setting, lashes",
    baraatInc2:
      "<b>With services:</b>&nbsp;Rs. 45,000 — Bridal Glow Facial, whitening mani/pedi, head massage + protein treatment, haircut, full arms + legs wax, eyebrows, face wax/threading",
    partyInc1: "<b>Included:</b>&nbsp;full party makeup — Rs. 5,000",
    partyInc2: "<b>With hairstyle:</b>&nbsp;Rs. 6,000 — agreed before we start",
    partyWa: "Hi Bitana's! I want party makeup (Rs. 5,000, or Rs. 6,000 with hairstyle). What slots are open?",
    cutPrice: "Rs. 2,500",
    cutLine: "<b>Haircut + blow dry:</b>&nbsp;Rs. 2,500 shoulder · Rs. 3,000 below shoulder · Rs. 4,000 tailbone (Peshawar list)",
  },
  Islamabad: {
    name: "Islamabad",
    wa: "923339950513",
    tel: "+923339950513",
    telDisplay: "0333 995 0513",
    address: "Embassy Gardens Plaza, Sector C1, Bahria Enclave, Islamabad",
    shortArea: "Bahria Enclave",
    bridal: { Baraat: 35000, BaraatSvc: 50000, Walima: 30000, Mehndi: 20000, Nikkah: 25000, Party: 4000 },
    partyRange: "Rs. 4,000–8,000",
    partyCard: "Rs. 4,000–7,000",
    note: "Showing Islamabad prices. Every Islamabad bridal booking includes skin prep, makeup, hairstyle, dupatta draping, jewellery setting and press-on nails. Baraat with services (Rs. 50,000) adds full arms + half legs wax, bridal mani/pedi, bridal facial, hair protein treatment, eyebrows + upper lip threading.",
    baraatInc1: "<b>Included:</b>&nbsp;skin prep, makeup, hairstyle, dupatta draping, jewellery setting, press-on nails",
    baraatInc2:
      "<b>With services:</b>&nbsp;Rs. 50,000 — full arms + half legs wax, bridal mani/pedi, bridal facial, hair protein treatment, eyebrows + upper lip threading",
    partyInc1: "<b>Three tiers:</b>&nbsp;Junior Rs. 4,000 · Senior Rs. 5,000 · Signature Rs. 7,000",
    partyInc2: "<b>Add a hairstyle:</b>&nbsp;+Rs. 1,000 on every tier — Rs. 5,000 / 6,000 / 8,000",
    partyWa: "Hi Bitana's! I want party makeup (Junior Rs. 4,000 / Senior Rs. 5,000 / Signature Rs. 7,000). What slots are open?",
    cutPrice: "Rs. 2,500",
    cutLine: "<b>Haircut + blow dry:</b>&nbsp;Rs. 2,500–4,000 by length on the Peshawar list — Islamabad confirms its price in chat before you book",
  },
};

export const PESHAWAR_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Bitana%27s+Zangal+Market+Hayatabad+Peshawar";
