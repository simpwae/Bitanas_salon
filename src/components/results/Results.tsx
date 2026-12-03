/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import { Wa } from "../Wa";

export function Results() {
  const [pos, setPos] = useState(50);
  return (
    <section id="results">
      <div className="wrap">
        <div className="sec-head">
          <span className="no">07</span>
          <div>
            <h2>Drag it. See the work.</h2>
            <p>No filters doing the talking. Drag the handle across a real chair-side result.</p>
          </div>
        </div>
        <div className="ba">
          <div className="ba-stage" style={{ "--pos": `${pos}%` } as React.CSSProperties}>
            <img src="/images/before-no-makeup.jpg" alt="Before — bare skin, no makeup, hair pulled back" />
            <img
              className="ba-after"
              src="/images/after-occasion-makeup.jpg"
              alt="After — full occasion makeup with styled hair and jewellery"
            />
            <span className="ba-tag before">Before</span>
            <span className="ba-tag after">After</span>
            <div className="ba-handle">
              <div className="ba-knob">⇔</div>
            </div>
            <input
              className="ba-range"
              type="range"
              min={2}
              max={98}
              value={pos}
              onChange={(e) => setPos(Number(e.target.value))}
              aria-label="Reveal the after photo"
            />
          </div>
          <div className="ba-meta">
            <span className="chip">
              Service <b>Occasion makeup</b>
            </span>
            <span className="chip">
              Price <b>from Rs. 20,000</b>
            </span>
            <span className="chip">
              Time <b>≈ 2 hrs</b>
            </span>
            <span className="chip">
              Hair &amp; setting <b>included</b>
            </span>
            <Wa
              className="btn btn-wa"
              msg="Hi Bitana's! I saw the before/after makeup result. I want the same for my event."
              style={{ padding: "10px 16px", minHeight: "2.6rem" }}
            >
              I want this look
            </Wa>
          </div>
        </div>
        <p className="fineprint" style={{ marginTop: 10 }}>
          Concept pairing for this redesign pitch — Bitana&apos;s own same-client, same-light before/afters drop into
          this frame on the live site.
        </p>
      </div>
    </section>
  );
}
