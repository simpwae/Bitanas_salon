/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { LOOKS, LOOK_ORDER, type LookKey } from "@/data/looks";
import { useSite } from "../SiteContext";
import { fmt } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";

export function Looks() {
  const { branch, branchName } = useSite();
  const [look, setLook] = useState<LookKey>("Baraat");
  const L = LOOKS[look];
  const price = branch.bridal[L.priceKey];
  const msg = `Hi Bitana's! I want the ${look} look (makeup from ${fmt(price)}) at the ${branchName} branch. Please check my date.`;

  return (
    <section id="looks">
      <div className="wrap">
        <div className="sec-head">
          <span className="no">01</span>
          <div>
            <h2>
              Pick the day. <span className="u-urdu">دیکھو</span> See the whole look.
            </h2>
            <p>
              Every occasion, planned end to end — the makeup, the hair, the dupatta, the mehndi, the price and the time.
              No guessing.
            </p>
          </div>
          <a className="btn btn-gulab cta-mini" href="#datelock">
            Lock a date
          </a>
        </div>
        <div className="lookboard">
          <div className="look-tabs" role="tablist" aria-label="Occasion look board">
            {LOOK_ORDER.map((key) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={look === key}
                onClick={() => setLook(key)}
              >
                {key}
              </button>
            ))}
          </div>
          <div className="look-body">
            <div className="look-photo">
              <img src={L.img} alt={L.alt} />
              <div className="from-tag">
                Makeup from <b>{fmt(price)}</b>
              </div>
            </div>
            <div className="look-info">
              <h3>{L.name}</h3>
              <p className="look-line">{L.line}</p>
              <div className="look-specs">
                <div className="spec">
                  <b>Makeup</b>
                  <span>{L.makeup}</span>
                </div>
                <div className="spec">
                  <b>Hair</b>
                  <span>{L.hair}</span>
                </div>
                <div className="spec">
                  <b>Dupatta &amp; setting</b>
                  <span>{L.dupatta}</span>
                </div>
                <div className="spec">
                  <b>Mehndi</b>
                  <span>{L.mehndi}</span>
                </div>
                <div className="spec">
                  <b>Time in chair</b>
                  <span>{L.time}</span>
                </div>
                <div className="spec">
                  <b>Book by</b>
                  <span>{L.bookby}</span>
                </div>
              </div>
              <div className="look-actions">
                <a className="btn btn-wa" href={waLink(branch.wa, msg)} target="_blank" rel="noopener">
                  Book this look on WhatsApp
                </a>
                <a className="btn btn-ghost" href="#build">
                  Add it to Build My Look
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
