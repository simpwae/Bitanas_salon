import { BRANCHES, type BranchName } from "./branches";

type Rate = number | readonly [min: number, max: number] | { from: number } | "Consultation";
type Service = readonly [name: string, rate: Rate];
type ServiceGroup = {
  title?: string;
  services: readonly Service[];
  note?: string;
};
type Category = { title: string; groups: readonly ServiceGroup[] };

const polish: Category = {
  title: "Polish & shine",
  groups: [{ services: [
    ["Face bleach", 1000], ["Skin polish", 2000], ["Hands & feet polish", 2000],
    ["Full arms polish", 1500], ["Full legs polish", 2500], ["Underarms polish", 1500],
    ["Back polish", 1500], ["Full body polish", 5000], ["Full body scrub", 6000],
  ] }],
};

const smoothing: ServiceGroup[] = [
  { title: "Hair Botox", services: [
    ["Shoulder", 12000], ["Below shoulder", 15000], ["Mid-back", 20000],
    ["Waist", 23000], ["Longer", 25000],
  ] },
  { title: "Keratin", services: [
    ["Shoulder", 15000], ["Below shoulder", 20000], ["Mid-back", 25000],
    ["Waist", 30000], ["Longer", 32000],
  ] },
  { title: "Nanoplastia", services: [
    ["Shoulder", 18000], ["Below shoulder", 22000], ["Mid-back", 28000],
    ["Waist", 32000], ["Longer", 35000],
  ] },
];

const mehndi: Category = {
  title: "Mehndi",
  groups: [{ title: "Per hand, per side", services: [
    ["Tier 1", [500, 700]], ["Tier 2", [1200, 1500]], ["Tier 3", [1600, 2000]],
    ["Tier 4", [2000, 2500]], ["Bridal mehndi", [10000, 12000]],
  ] }],
};

function bridal(branch: BranchName): ServiceGroup {
  const prices = BRANCHES[branch].bridal;
  return { title: "Bridal makeup", services: [
    ["Engagement / Nikkah makeup", prices.Nikkah], ["Mehndi makeup", prices.Mehndi],
    ["Baraat makeup without services", prices.Baraat], ["Baraat makeup with services", prices.BaraatSvc],
    ["Walima makeup", prices.Walima],
  ] };
}

const massage: readonly Service[] = [
  ["Head massage (15 min)", 1000], ["Head & shoulders (20 min)", 1500],
  ["Back massage (20 min)", 1500], ["Half arms (20 min)", 1500], ["Full arms (30 min)", 2000],
  ["Half legs (20 min)", 1500], ["Full legs (30 min)", 2500], ["Full body (60 min)", 6000],
];

export const SERVICE_MENU = {
  Peshawar: [
    { title: "Makeup & bridal", groups: [
      bridal("Peshawar"),
      { title: "Party makeup", services: [
        ["Party makeup", BRANCHES.Peshawar.bridal.Party], ["Party makeup with hairstyle", 6000],
      ] },
      { title: "Glam enhancements", services: [
        ["Dupatta draping, scarf or saree setting (each)", 700], ["Jewellery setting", 600],
        ["Nail paint for hands or feet", 300], ["Lipstick application", 350],
        ["Lash application with lashes", 700], ["Lash application only", 300],
        ["Mascara & eyeliner", 600], ["Eye makeup", 2000], ["Base application", 1500],
      ] },
    ] },
    { title: "Haircuts & styling", groups: [
      { title: "Cuts & trims", services: [
        ["Hair wash", 1000], ["Haircut with blow dry, shoulder", 2500],
        ["Haircut with blow dry, below shoulder", 3000], ["Haircut with blow dry, extra long", 4000],
        ["Straight trim", 1200], ["U-shape trim", 1500], ["Split ends cut", 1200],
        ["Flicks / curtain bangs", 500], ["Curtain bangs with Korean bangs", 1000], ["Half front cut", 1200],
      ] },
      { title: "Styling", services: [
        ["Blow dry, shoulder", 1500], ["Blow dry, below shoulder", 2500], ["Blow dry, tailbone", 3000],
        ["Hair straightening, shoulder", 1500], ["Hair straightening, below shoulder", 2000],
        ["Hair straightening, tailbone", 2500], ["Hairstyle, shoulder", 2500],
        ["Hairstyle, below shoulder", 3000], ["Hairstyle, tailbone", 3500],
      ] },
    ] },
    { title: "Hair colour & treatments", groups: [
      { title: "Colour", services: [
        ['Root touch-up (1″), Dikson / Bremod / GK / Indola', 2500],
        ['Root touch-up (1″), L’Oréal Majirel', 3000],
        ['Root touch-up (1″), INOA ammonia-free', 3500],
        ["Hair glossing, shoulder", 3000], ["Hair glossing, below shoulder", 4000], ["Hair glossing, tailbone", 5000],
        ["Colour change, highlights, lowlights, balayage, ombré, fashion colour, dip dye or vivid colour", "Consultation"],
        ["Colour application, full head", 1000],
        ["Colour application by length", [1300, 2000]],
        ["Toning / glossing by length", [3000, 5000]],
      ], note: "Colour application by length is listed at Rs. 1,300, Rs. 1,500 and Rs. 2,000. Toning / glossing by length is listed at Rs. 3,000, Rs. 4,000 and Rs. 5,000. Ask the branch which rate applies." },
      { title: "Hair care", services: [
        ["Hair protein treatment by length", [2500, 5000]], ["Hot oil treatment by length", [2500, 5000]],
      ], note: "Both treatments are listed at Rs. 2,500, Rs. 3,500 and Rs. 5,000 by length." },
      ...smoothing,
    ] },
    { title: "Threading & waxing", groups: [
      { title: "Threading & shaping", services: [
        ["Eyebrows", 250], ["Upper lip", 100], ["Chin", 200], ["Forehead", 250], ["Cheeks", 250],
        ["Full face", 1000], ["Half face", 500], ["Eyebrow mapping", 1500], ["Eyebrow tint", 1000],
      ] },
      { title: "Fruit wax for threading & shaping", services: [
        ["Eyebrows", 500], ["Upper lip", 200], ["Chin", 300], ["Forehead", 400], ["Cheeks", 500],
        ["Full face", 1200], ["Half face", 800],
      ] },
      { title: "Waxing Lounge · Fruit wax", services: [
        ["Full face", 1000], ["Neck", 500], ["Nose", 300], ["Forehead", 400], ["Sideburns", 500],
        ["Half face", 800], ["Chin", 300], ["Upper lip", 200], ["Half arms", 800], ["Full arms", 1500],
        ["Half legs", 1000], ["Full legs", 2500], ["Underarms", 500], ["Back", 2000], ["Bikini", 2000],
        ["Full body without face & underarms", 6500], ["Full body with face & underarms", 8000],
        ["Belly", 1500], ["Thighs", 1500],
      ] },
      { title: "Waxing Lounge · Sugar wax", services: [
        ["Full face", 1000], ["Neck", 300], ["Nose", 200], ["Forehead", 300], ["Sideburns", 400],
        ["Half face", 600], ["Chin", 200], ["Upper lip", 200], ["Half arms", 600], ["Full arms", 1300],
        ["Half legs", 900], ["Full legs", 2000], ["Underarms", 400], ["Back", 1500], ["Bikini", 1500],
        ["Full body without face & underarms", 5500], ["Full body with face & underarms", 6800],
        ["Belly", 1200], ["Thighs", 1200],
      ] },
    ] },
    { title: "Facials & skin", groups: [
      { title: "Facials & cleansing", services: [
        ["Deep cleansing", 1500], ["Deep cleansing with Janssen", 2000], ["Nose blackhead removal", 600],
        ["Acne facial", 3000], ["Basic facial", 3000], ["Herbal fruit facial", 3000],
        ["Skin tightening facial", 4500], ["Gold facial", 3500], ["Whitening facial", 3000],
        ["Janssen whitening facial", 5500], ["Thalgo facial", 6000], ["Conatural facial", 4500],
        ["Conatural brightening", 5000],
      ] },
      { title: "Hydra & skin treatments", services: [
        ["LED therapy", 2000], ["High frequency", 3000], ["Hydra Manual", 5000],
        ["Hydra Basic", 6000], ["Hydra Advanced", 8000],
      ] },
    ] },
    polish,
    { title: "Manicure & pedicure", groups: [
      { title: "Manicure", services: [
        ["Glow Basic", 1000], ["Whitening", 1500], ["Spa", 800], ["Paraffin", 1000], ["Conatural", 2000],
      ] },
      { title: "Pedicure", services: [
        ["Glow Basic", 1000], ["Whitening", 2000], ["Spa", 1000], ["Paraffin", 1000], ["Conatural", 3000],
      ] },
    ] },
    { title: "Nail bar", groups: [{ services: [
      ["French tips with regular nail paint", 1200], ["Gel French tips", 2000], ["Temporary nails", 1000],
      ["Acrylic nails full set", 5000], ["Gel nails full set", 4000], ["Gel / acrylic nail removal", 2000],
      ["Regular nail colour", 300], ["Regular nail colour with filing", 500],
      ["Gel polish (single colour)", 1500], ["Gel nail paint removal", 500],
    ] }] },
    { title: "Massage", groups: [{ services: [
      ...massage, ["Face massage (10 min)", 600], ["Face, neck & shoulders (20 min)", 2000],
      ["Hands or feet (20 min)", 1000],
    ] }] },
    mehndi,
    { title: "Kids’ services", groups: [{ services: [
      ["Side trims", 600], ["Short haircut", 1500], ["Medium haircut", 2000],
      ["Long or voluminous haircut", 2500], ["Hair styling", [500, 2000]], ["Basic mehndi (per side)", 250],
      ["Simple nail colour (per hand or foot)", 100], ["Nail paint with nail art", [300, 500]],
    ] }] },
    { title: "Beauty training courses", groups: [{ services: [
      ["Self-grooming (hair, skin & makeup)", 50000], ["Self-grooming hair (5 days)", 30000],
      ["Self-grooming skin (5 days)", 20000], ["Self-grooming makeup (5 days)", 20000],
      ["Professional hairstyling (10 days)", 30000], ["Professional hair colouring (10 days)", 50000],
      ["Professional skin (10 days)", 30000], ["Professional haircut (10 days)", 30000],
      ["Professional makeup (10 days)", 50000], ["Professional course (90 days)", 150000],
      ["Gel & acrylic (10 days)", 100000],
    ] }] },
  ],
  Islamabad: [
    { title: "Makeup & bridal", groups: [
      bridal("Islamabad"),
      { title: "Party makeup", services: [
        ["Junior party makeup", BRANCHES.Islamabad.bridal.Party], ["Junior party makeup with hairstyle", 5000],
        ["Senior party makeup", 5000], ["Senior party makeup with hairstyle", 6000],
        ["Signature party makeup", 7000], ["Signature party makeup with hairstyle", 8000],
      ] },
      { title: "Glam enhancements", services: [
        ["Scarf setting", 1000], ["Saree setting", 1500], ["Nail paint", 300],
        ["Lipstick application", 300], ["Lash application only", 300], ["Lash application with lashes", 600],
        ["Mascara & eyeliner", 500], ["Eye makeup", 2000], ["Base application", 2000],
      ] },
    ] },
    { title: "Haircuts & styling", groups: [
      { title: "Cuts & trims", services: [
        ["Signature haircut", 5000], ["Haircut with blow dry", [2500, 4000]],
        ["Signature haircut (kids under 8)", 3000], ["Haircut (kids under 8)", [1500, 2000]],
        ["Straight trim", 1000], ["U-shape trim", 1500], ["Hair wash with conditioning", 1000],
      ] },
      { title: "Styling", services: [
        ["Bridal hairstyle", 4000], ["Party hairstyle", [2500, 3500]],
        ["Baby hairstyle (under 8)", [1500, 2000]], ["Blow dry", [2000, 3500]], ["Hair straightening", [1500, 2500]],
      ] },
    ] },
    { title: "Hair colour & treatments", groups: [
      { title: "Colour", services: [
        ['Root touch-up (1″), GK / Indola / Bremod', 2500], ['Root touch-up (1″), L’Oréal Majirel', 3000],
        ['Root touch-up (1″), L’Oréal INOA ammonia-free', 3500], ["Strand test", 500],
        ["Root colour application (own product)", 1000], ["Full head colour application", [1500, 2000]],
        ["Toning / glossing", [3000, 5000]], ["Highlights / lowlights / balayage", { from: 15000 }],
        ["Fashion colour / dip dyes / vivid colour", { from: 10000 }], ["Balayage / ombré", { from: 15000 }],
      ], note: "The branch confirms final prices for services marked ‘From’ after consultation." },
      { title: "Hair care", services: [
        ["Hair protein treatment", [2500, 5000]], ["Hair protein treatment with head massage", [3500, 5500]],
      ] },
      ...smoothing,
    ] },
    { title: "Threading & waxing", groups: [
      { title: "Face threading", services: [
        ["Eyebrows", 300], ["Upper lip", 100], ["Chin", 200], ["Forehead", 200],
        ["Half face", 500], ["Full face", 1000], ["Eyebrow mapping with threading", 1500],
      ] },
      { title: "Face wax", services: [
        ["Eyebrows", 500], ["Upper lip", 200], ["Chin", 300], ["Forehead", 400],
        ["Half face", 600], ["Full face", 1200], ["Nose", 200], ["Sideburns", 500],
        ["Eyebrow mapping with wax", 2000],
      ] },
      { title: "Body wax", services: [
        ["Half arms", 800], ["Full arms", 1500], ["Full arms & underarms", 2000], ["Underarms", 500],
        ["Half legs", 1000], ["Full legs", 2500], ["Thighs", 1500], ["Back", 2000],
        ["Belly", 1500], ["Bikini", 2000], ["Full body wax", 6500], ["Full body wax", 7500],
      ], note: "The menu lists two full body wax rates. Ask the branch what each option includes." },
    ] },
    { title: "Facials & skin", groups: [
      { title: "Facials & cleansing", services: [
        ["Basic facial", 2500], ["Herbal fruit facial", 3000], ["Skin tightening facial", 4500],
        ["Gold facial", 3500], ["Co-Natural facial", 4500], ["Whitening facial", 4000],
        ["Janssen whitening facial", 5500], ["Thalgo facial", 6500], ["Co-Natural brightening", 5000],
        ["Deep cleansing", 1500], ["Deep cleansing with Janssen", 2000], ["Co-Natural cleansing therapy", 3000],
      ] },
      { title: "Hydra & skin treatments", services: [
        ["LED therapy", 2000], ["High frequency", 3500], ["Hydra Manual", 5500],
        ["Hydra Basic", 6000], ["Hydra Advanced", 8000],
      ] },
    ] },
    polish,
    { title: "Manicure & pedicure", groups: [
      { title: "Manicure", services: [
        ["Glow Basic", 1000], ["Whitening", 1500], ["Royal", 2000], ["Organic", 1500],
        ["Spa", 800], ["Co-Natural", 2000], ["Paraffin", 1000],
      ] },
      { title: "Manicure & pedicure", services: [
        ["Glow Basic", 2500], ["Whitening", 3500], ["Royal", 4000], ["Organic", 3500],
        ["Spa", 1500], ["Co-Natural", 5000], ["Paraffin", 1500],
      ] },
      { title: "Pedicure", services: [["Dry pedicure", 1000]] },
    ] },
    { title: "Nail bar", groups: [
      { title: "Temporary extensions", services: [
        ["Solid gel", 3500], ["French tips", 4000], ["Ombré", 4500], ["Minimal design", [4500, 6500]],
        ["Maximal design", [6500, 8500]], ["Cat eye", 5000], ["Regular polish", 2000],
      ] },
      { title: "Gel polish on natural nails", services: [
        ["Solid gel", 1500], ["French tips", 2000], ["Ombré", 2500], ["Minimal design", [3000, 5000]],
        ["Maximal design", [5000, 7000]], ["Cat eye", 3000],
      ] },
      { title: "Custom press-ons", services: [
        ["Solid gel", 1800], ["French tips", 2000], ["Ombré", 2500], ["Minimal design", [2500, 3500]],
        ["Maximal design", [3500, 5000]], ["Cat eye", 3000],
      ] },
      { title: "Acrylic nails", services: [
        ["Solid gel", 6500], ["French tips", 7000], ["Ombré", 7500], ["Minimal design", [8000, 10000]],
        ["Maximal design", [10000, 12000]], ["Cat eye", 8000],
      ] },
      { title: "Gel nails", services: [
        ["Solid gel", 5500], ["French tips", 6000], ["Ombré", 6500], ["Minimal design", [7000, 9000]],
        ["Maximal design", [9000, 11000]], ["Cat eye", 7000],
      ] },
      { title: "Builder gel", services: [
        ["Solid gel", 4500], ["French tips", 5000], ["Ombré", 5500], ["Minimal design", [6000, 8000]],
        ["Maximal design", [8000, 10000]], ["Cat eye", 6000],
      ] },
      { title: "Add-ons", services: [
        ["Nail colour", 300], ["OPI nail colour", 500], ["786 nail colour", 500], ["Nail filing & shaping", 1000],
      ] },
    ] },
    { title: "Massage", groups: [{ services: [...massage, ["Full body stretching massage (75 min)", 7000]] }] },
    mehndi,
    { title: "Lash bar", groups: [{ services: [
      ["Classic", 7000], ["Hybrid", 8000], ["Volume", 9000], ["Mega volume", 10000], ["Lash lift", 4000],
    ] }] },
  ],
} satisfies Record<BranchName, readonly Category[]>;

export type { Category, Rate };
