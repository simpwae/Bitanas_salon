/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { useSite } from "../SiteContext";
import { fmt } from "@/lib/format";
import type { EventKey } from "@/data/booking";

const RIBBON = [
  "Baraat Rs. 30,000",
  "Walima Rs. 25,000",
  "Nikkah Rs. 20,000",
  "Mehndi Rs. 15,000",
  "Party makeup from Rs. 4,000",
  "Haircut + blow dry Rs. 2,500",
  "Keratin Rs. 15,000–32,000",
  "Hair Botox Rs. 12,000–25,000",
  "Hydra Facial Rs. 6,000",
  "Nail art Rs. 500–1,000",
  "Mehndi design Rs. 700–2,000",
];

const FILMS = [
  { img: "/images/baraat-bride.jpg", alt: "Baraat bridal look", label: "Baraat", film: "baraat" },
  { img: "/images/after-occasion-makeup.jpg", alt: "Walima bride in a pale mint outfit", label: "Walima", film: "walima" },
  { img: "/images/nikkah-bride.jpg", alt: "Nikkah bride with soft makeup", label: "Nikkah", film: "nikkah" },
  { img: "/images/mehndi-hands.jpg", alt: "Bridal mehndi on both hands", label: "Mehndi", film: null },
  { img: "/images/hair-colour.jpg", alt: "Fresh full-head hair colour, back view", label: "Full colour", film: null },
  { img: "/images/keratin-hair.jpg", alt: "Long straight hair after a keratin treatment", label: "Keratin", film: null },
  { img: "/images/nail-art.jpg", alt: "Nail art being applied in the salon", label: "Nail art", film: null },
  { img: "/images/party-makeup.jpg", alt: "Party makeup look", label: "Party", film: "party" },
] as const;

const FILM_STATIC: Record<string, string> = {
  Mehndi: "from Rs. 700",
  "Full colour": "Rs. 6,000–15,000",
  Keratin: "Rs. 15,000–32,000",
  "Nail art": "Rs. 500–1,000",
};

export function Hero() {
  const { branch, setDlEvent, setDlDate } = useSite();
  const bd = branch.bridal;
  const [hbEvent, setHbEvent] = useState<EventKey>("Baraat");
  const [hbDate, setHbDate] = useState("");

  const filmPrice = (f: (typeof FILMS)[number]): string => {
    if (f.film === "baraat") return "from " + fmt(bd.Baraat);
    if (f.film === "walima") return "from " + fmt(bd.Walima);
    if (f.film === "nikkah") return "from " + fmt(bd.Nikkah);
    if (f.film === "party") return branch.partyRange;
    return FILM_STATIC[f.label];
  };

  return (
    <div className="hero">
      <div className="hero-grid">
        <div className="hero-col">
          <div className="hero-photo">
            <img
              src="/images/hero-bride.jpg"
              alt="Bitana's bride in a soft champagne outfit with floral styling and full occasion makeup"
              fetchPriority="high"
            />
            <a className="back-arrow" href="#looks" aria-label="See the looks">
              ↩
            </a>
            <div className="hero-notch">
              Your beauty journey<b>Starts here ↓</b>
            </div>
            <div className="hero-stamp">
              <span>Baraat makeup</span>
              <b>{fmt(bd.Baraat)}</b>
              <span>no services</span>
            </div>
            <div className="hero-photo-card">
              <b>Same artist for your trial and your Baraat.</b>
              <span>That is the promise — written into every bridal booking.</span>
            </div>
          </div>
          <div className="hero-dense" aria-label="Before and after, prices and trust">
            <div className="hero-thumbs">
              <a href="#results">
                <img src="/images/before-no-makeup.jpg" alt="Before — no makeup" loading="lazy" />
                <span>Before</span>
              </a>
              <a href="#results">
                <img src="/images/after-occasion-makeup.jpg" alt="After — full occasion makeup" loading="lazy" />
                <span className="after">After</span>
              </a>
              <a href="#looks">
                <img src="/images/baraat-bride.jpg" alt="Baraat bridal look" loading="lazy" />
                <span className="after">Baraat</span>
              </a>
            </div>
            <div className="hero-price-ribbon">
              <span>
                Baraat <b>{fmt(bd.Baraat)}</b>
              </span>
              <span>
                Walima <b>{fmt(bd.Walima)}</b>
              </span>
              <span>
                Nikkah <b>{fmt(bd.Nikkah)}</b>
              </span>
              <span>
                Mehndi <b>{fmt(bd.Mehndi)}</b>
              </span>
            </div>
            <div className="hero-trust">
              <span>
                <b>★ 4.8</b> on Google
              </span>
              <span>
                <b>Same artist</b> trial → Baraat
              </span>
              <span>
                <b>No hidden charges</b> — price in writing
              </span>
              <span>
                <b>25% advance</b> locks your date
              </span>
            </div>
          </div>
        </div>
        <div className="hero-copy">
          <span className="hero-eyebrow">Your beauty journey starts here</span>
          <h1>
            Book your
            <br />
            Top <span className="grad">Beauty</span> expert
            <br />
            Bridal look<span className="mini-logo">BITANA&apos;S</span>
          </h1>
          <p className="urdu-line">
            <span className="urdu">دلہن</span> · makeup, hair, dupatta setting and mehndi — one team, one morning, no
            running around.
          </p>
          <div className="price-chips">
            <a href="#prices">
              Baraat <span>{fmt(bd.Baraat)}</span>
            </a>
            <a href="#prices">
              Walima <span>{fmt(bd.Walima)}</span>
            </a>
            <a href="#prices">
              Party makeup <span>{branch.partyRange}</span>
            </a>
            <a href="#prices">
              Haircut <span>{fmt(2500)}</span>
            </a>
          </div>
          <hr className="hero-rule" />
          <p className="hero-sub">
            Discover trusted professionals, compare real prices, and book in a few taps.{" "}
            <b>Baraat makeup from {fmt(bd.Baraat)}.</b> See exactly what is included before you pay anything. No hidden
            charges — the price you see is the price you pay.
          </p>
          <div className="hero-ctas">
            <a className="btn btn-dark" href="#prices">
              Explore Services →
            </a>
            <a className="btn btn-outline" href="#artists">
              Find Stylists
            </a>
          </div>
          <form
            className="bookbar"
            onSubmit={(e) => {
              e.preventDefault();
              setDlEvent(hbEvent);
              if (hbDate) setDlDate(hbDate);
              document.getElementById("datelock")?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
          >
            <div>
              <label htmlFor="hbEvent">Your event</label>
              <select id="hbEvent" value={hbEvent} onChange={(e) => setHbEvent(e.target.value as EventKey)}>
                <option value="Baraat">Baraat</option>
                <option value="Walima">Walima</option>
                <option value="Mehndi">Mehndi</option>
                <option value="Nikkah">Nikkah</option>
                <option value="Party">Party / event</option>
              </select>
            </div>
            <div>
              <label htmlFor="hbDate">Your date</label>
              <input type="date" id="hbDate" value={hbDate} onChange={(e) => setHbDate(e.target.value)} />
            </div>
            <button className="go" type="submit">
              Check my date →
            </button>
          </form>
          <div className="hero-stats">
            <div className="hstat">
              <div className="lbl">Google rating</div>
              <div className="val">
                4.8<span className="star">★</span>
              </div>
            </div>
            <div className="hstat">
              <div className="lbl">Two branches</div>
              <div className="val" style={{ fontSize: "1.25rem", paddingTop: 6 }}>
                Peshawar • Islamabad
              </div>
            </div>
            <div className="premium-card">
              <span className="dots">● ● ●</span>
              <p>Premium beauty — your look, hair &amp; services designed to bring out your best look.</p>
            </div>
          </div>
          <div className="hero-proof">
            <span>
              <b>★ 4.8</b> Google rating
            </span>
            <span>
              <b>Hayatabad</b> Phase 6, Peshawar
            </span>
            <span>
              <b>10:30am–7:30pm</b> approx.
            </span>
            <span>
              <b>25%</b> advance locks your date
            </span>
          </div>
        </div>
      </div>
      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[...RIBBON, ...RIBBON].map((s, i) => (
            <span key={i}>
              {s} <i>◆</i>
            </span>
          ))}
        </div>
      </div>
      <div className="filmstrip">
        <p className="filmstrip-note">The looks · tap any look to price it</p>
        <div className="wrap">
          {FILMS.map((f) => (
            <a className="film" href="#looks" key={f.label}>
              <img src={f.img} alt={f.alt} loading="lazy" />
              <b>{f.label}</b>
              <span>{filmPrice(f)}</span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
