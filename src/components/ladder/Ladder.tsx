"use client";

import { useState } from "react";
import { LADDER, LADDER_BUTTONS, TREATMENTS } from "@/data/ladder";
import { useSite } from "../SiteContext";
import { fmt } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";

const MARK_Y = [38, 106, 174, 242, 310];

export function Ladder() {
  const { branch, branchName } = useSite();
  const [lenIdx, setLenIdx] = useState(0);
  const L = LADDER[lenIdx];
  const prices: Record<string, number> = { keratin: L.keratin, botox: L.botox, nano: L.nano };

  return (
    <section id="ladder">
      <div className="wrap">
        <div className="sec-head">
          <span className="no">04</span>
          <div>
            <h2>The Hair-Length Ladder</h2>
            <p>
              Treatment prices change with length. Fair enough — but you should see your number before you book, not in
              the chair. Tap your length.
            </p>
          </div>
        </div>
        <div className="ladder grain">
          <div className="ladder-in">
            <div className="strand-box">
              <svg className="strand-svg" viewBox="0 0 92 340" aria-hidden="true">
                <defs>
                  <linearGradient id="strandG" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#F052C9" />
                    <stop offset="1" stopColor="#8B5CF6" />
                  </linearGradient>
                </defs>
                <path d="M20 6 C 10 90, 30 200, 20 334" stroke="url(#strandG)" strokeWidth="5" fill="none" strokeLinecap="round" />
                <path d="M46 6 C 40 110, 52 220, 46 334" stroke="url(#strandG)" strokeWidth="6" fill="none" strokeLinecap="round" />
                <path d="M72 6 C 82 90, 62 200, 72 334" stroke="url(#strandG)" strokeWidth="5" fill="none" strokeLinecap="round" />
                <g fontFamily="Manrope" fontSize="10" fill="#C026D3" fontWeight="800">
                  {MARK_Y.map((cy, i) => (
                    <circle key={cy} cx="46" cy={cy} r="6" fill={i === lenIdx ? "#9333EA" : "#D8CCEE"} />
                  ))}
                </g>
              </svg>
              <div className="strand-levels">
                {LADDER_BUTTONS.map((b, i) => (
                  <button key={b.label} type="button" aria-pressed={lenIdx === i} onClick={() => setLenIdx(i)}>
                    {b.label}
                    <small>{b.sub}</small>
                  </button>
                ))}
              </div>
            </div>
            <div className="ladder-body">
              <h3>{L.name}</h3>
              <p>
                Your treatment prices at this length. Final quote confirmed on WhatsApp after a photo of your hair —
                front and back, daylight.
              </p>
              <div className="treat-rows">
                {TREATMENTS.map((t) => {
                  const price = prices[t.key];
                  const msg = `Hi Bitana's! I want ${t.name} (${fmt(price)}) for ${L.name.toLowerCase()} hair at the ${branchName} branch. Please confirm slots.`;
                  return (
                    <div className="treat" key={t.key}>
                      <div className="nm">
                        <b>{t.name}</b>
                        <span>{t.blurb}</span>
                      </div>
                      <div className="pr">{fmt(price)}</div>
                      <a href={waLink(branch.wa, msg)} target="_blank" rel="noopener">
                        Book
                      </a>
                    </div>
                  );
                })}
              </div>
              <p className="fineprint" style={{ color: "#C8A9B4", marginTop: 12 }}>
                Keratin Rs. 15,000–32,000, Hair Botox Rs. 12,000–25,000 and Nanoplastia Rs. 18,000–35,000 — the full
                per-length lists from Bitana&apos;s own published prices, the same at both branches.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
