"use client";

import { PESHAWAR_MAPS_URL } from "@/data/branches";
import { Wa } from "../Wa";

export function Proof() {
  return (
    <section id="proof">
      <div className="wrap">
        <div className="proof grain">
          <div className="proof-in">
            <div className="proof-cell">
              <div className="big">
                4.8<span style={{ fontSize: "1.4rem" }}>/5</span>
              </div>
              <div className="stars" aria-hidden="true">
                ★★★★★
              </div>
              <h3>Google rating, Peshawar</h3>
              <p>
                The rating brides in Hayatabad already checked before booking. Read the reviews yourself — search
                &quot;Bitana&apos;s Peshawar&quot; on Google Maps.
              </p>
            </div>
            <div className="proof-cell">
              <h3>Find us in Hayatabad</h3>
              <p>
                <b>Flat 6, Block B, Zangal Market, Sector F8, Phase 6, Hayatabad, Peshawar.</b>
                <br />
                Zangal Market is the landmark — if you can find the market, you can find us.
              </p>
              <p style={{ marginTop: 8 }}>
                <a href={PESHAWAR_MAPS_URL} target="_blank" rel="noopener">
                  Open in Google Maps →
                </a>
              </p>
            </div>
            <div className="proof-cell">
              <h3>Hours &amp; booking</h3>
              <p>
                Open approx. <b>10:30 am – 7:30 pm</b>. Bridal mornings start earlier by booking. Fastest way in:
                WhatsApp — dates, prices and slots answered in chat, in writing.
              </p>
              <p style={{ marginTop: 8 }}>
                <Wa msg="Hi Bitana's! I have a question about booking.">Ask on WhatsApp →</Wa>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
