/**
 * Static section content — verbatim from the source markup:
 * artists, Baraat-morning timeline + promises, FAQs, and the pitch strip.
 */

export interface Artist {
  mono: string;
  role: string;
  blurb: string;
  does: string[];
}

export const ARTISTS: Artist[] = [
  {
    mono: "B",
    role: "Senior Bridal Artist",
    blurb: "Baraat and Walima faces. Does your trial, keeps your exact shade record, does your big day.",
    does: ["Baraat", "Walima", "Trials"],
  },
  {
    mono: "C",
    role: "Colour Specialist",
    blurb: "Full-head colour, balayage and correction. Strand check first, honest shade advice.",
    does: ["Colour", "Balayage", "Correction"],
  },
  {
    mono: "H",
    role: "Hair Treatment Lead",
    blurb: "Keratin, Botox and cuts. Quotes by your real length — the ladder above is her price list.",
    does: ["Keratin", "Botox", "Cuts"],
  },
  {
    mono: "M",
    role: "Mehndi & Nails Artist",
    blurb: "Bridal mehndi from Rs. 700 and nail art from Rs. 500. Send a reference photo, get a written quote.",
    does: ["Mehndi", "Nail art", "Party makeup"],
  },
];

export interface TimelineStep {
  time: string;
  title: string;
  text: string;
}

export const TIMELINE: TimelineStep[] = [
  { time: "9:00 am", title: "Arrive & prep", text: "Skin prep, hair washed and set. Chai is on us." },
  { time: "9:30 am", title: "Base & eyes", text: "Foundation matched to your skin, eye look built first so nothing rushes later." },
  { time: "11:00 am", title: "Full makeup done", text: "Lips, blush, setting. You check it in daylight, not just salon light." },
  { time: "11:30 am", title: "Hair & jewellery", text: "Hairstyle finished, tikka and set placed and pinned." },
  { time: "12:15 pm", title: "Dupatta setting", text: "Draped, pinned and spray-checked. It stays put through the rukhsati." },
  { time: "12:30 pm", title: "Ready", text: "Touch-up kit in your clutch. Photos before you leave, if you want them." },
];

export const PROMISES = [
  { title: "Same artist, trial to Baraat", text: "Whoever does your trial does your big day. No swaps on the morning." },
  { title: "No trainee on brides", text: "Bridal faces are senior-artist only. Trainees train on practice heads, not on you." },
  { title: "Touch-up kit included", text: "Lipstick, blotting sheets and pins go home with every bride." },
  { title: "Deposit rule, in writing", text: "25% advance. One free date move up to 7 days before. The rest is printed in Date Lock above." },
] as const;

/** FAQ answers are HTML in the source (rendered with <b> markup) — kept as HTML strings. */
export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "How much advance do I pay to lock my date?",
    a: "<b>25% of your event price.</b> Baraat makeup at Rs. 30,000 means Rs. 7,500 to hold the date. The balance is due on the day. Your advance and date are confirmed in your WhatsApp chat — that chat is your receipt.",
  },
  {
    q: "What if my date changes?",
    a: "<b>One date move is free</b> if you tell us 7 or more days before. Inside 7 days, the advance moves only if your new date is open. Final terms are confirmed by the salon in writing when you book.",
  },
  {
    q: "Can I get a refund if the event is cancelled?",
    a: "Tell us as early as you can. The salon confirms its refund position <b>in writing before you pay the advance</b> — ask for it in the same chat, so there is never a surprise later.",
  },
  {
    q: "Do I get a trial before the Baraat?",
    a: "Yes — and the <b>same senior artist</b> who does your trial does your Baraat. Your shades and products are written down at the trial, so the morning itself has no experiments.",
  },
  {
    q: "Why are there two Baraat prices — and why do the branches differ?",
    a: "<b>Makeup only vs. with services.</b> Peshawar: Rs. 30,000 makeup only, Rs. 45,000 with services — Bridal Glow Facial, whitening mani/pedi, head massage with protein treatment, haircut, full arms + full legs wax, eyebrows, face wax/threading. Islamabad: Rs. 35,000 / Rs. 50,000 with its own services list. Both are the branches' own published prices — toggle the branch at the top of this page and every price follows.",
  },
  {
    q: "My hair is very long. Will my keratin price change at the salon?",
    a: "Keratin runs <b>Rs. 15,000–32,000 by length</b> — that is the honest range. Send front and back photos of your hair on WhatsApp and get your exact number in writing before you travel.",
  },
  {
    q: "Where is the Islamabad branch?",
    a: "<b>Embassy Gardens Plaza, Sector C1, Bahria Enclave, Islamabad</b> — phone 0333 995 0513. It is on the branch card below, with tap-to-call and WhatsApp buttons.",
  },
];

/**
 * The pitch strip — see MIGRATION_NOTES.md. In the source this is a visible
 * section addressed to the Bitana's team ("For the Bitana's team · the pitch"),
 * not a customer-facing section. It is ported faithfully and rendered last,
 * exactly where the source places it.
 */
export const PITCH_ITEMS = [
  {
    title: "Prices nobody can search",
    text: "The whole site is 3 WordPress pages. Every price is text baked into image slides — 22 for Peshawar, 21 for Islamabad — in a carousel. Nothing is searchable, copyable or readable by Google, and no currency is shown.",
    alert: false,
  },
  {
    title: "No way to book",
    text: "No WhatsApp button, no booking, no hours, no social links, and no navigation on the branch pages. The homepage title is just \"Home -\" and the footer only says \"© 2026 Powered by WordPress\".",
    alert: false,
  },
  {
    title: "Two branches, two stories",
    text: "The branches charge different prices for the same services, in different designs. This redesign unifies them: one site, one branch switch, and every price on the page follows it.",
    alert: false,
  },
  {
    title: "Urgent: the site is flooded with casino spam",
    text: "Site search and the sitemap carry hundreds of gambling/casino posts (posted Oct–Dec 2026 under \"Wp_administrator\") — searching \"bridal\" returns casino pages. That is a hacked-site problem: it needs a security clean-up before any redesign launches, or Google will keep sending your brides to a casino.",
    alert: true,
  },
] as const;
