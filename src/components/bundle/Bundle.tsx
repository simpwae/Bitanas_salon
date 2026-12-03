"use client";

import { useMemo, useState } from "react";
import { BUNDLE_DEFAULT_SEL, bundleItems } from "@/data/booking";
import { useSite } from "../SiteContext";
import { fmt } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";

export function Bundle() {
  const { branch, branchName } = useSite();
  const [sel, setSel] = useState<Record<string, boolean>>(BUNDLE_DEFAULT_SEL);
  const items = useMemo(() => bundleItems(branch), [branch]);

  const toggle = (id: string, ev: string) => {
    setSel((s) => {
      if (ev === "Baraat") return { ...s, baraatSvc: false, baraatOnly: false, [id]: true };
      return { ...s, [id]: !s[id] };
    });
  };

  const picked = items.filter((o) => sel[o.id]);
  const separate = picked.reduce((sum, o) => sum + o.price, 0);
  const n = new Set(picked.map((o) => o.ev)).size;
  const pct = n >= 3 ? 10 : n === 2 ? 5 : 0;
  const total = Math.round((separate * (100 - pct)) / 100);
  const saving = separate - total;
  const advance = Math.round(total * 0.25);
  const names = picked.map((o) => o.name);

  const msg = names.length
    ? `Hi Bitana's! I want the 3-event bundle (${branchName}): ${names.join(", ")}. Bundle total ${fmt(total)} (separate ${fmt(separate)}). Please check my three dates.`
    : "Hi Bitana's! I want to ask about the 3-event bridal bundle.";

  return (
    <section id="bundle">
      <div className="wrap">
        <div className="sec-head">
          <span className="no">06</span>
          <div>
            <h2>
              Three events. One booking. <span className="u-urdu">تین دن</span>
            </h2>
            <p>
              Mehndi, Baraat and Walima with the same team, booked in one message. Tick what you need — watch what
              booking them together saves you.
            </p>
          </div>
        </div>
        <div className="builder">
          <div className="builder-in">
            <div className="opt-list">
              {items.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  className="opt"
                  aria-pressed={!!sel[o.id]}
                  onClick={() => toggle(o.id, o.ev)}
                >
                  <span className="tick">✓</span>
                  <span className="nm">
                    <b>{o.name}</b>
                    <span>{o.note}</span>
                  </span>
                  <span className="pr">{fmt(o.price)}</span>
                </button>
              ))}
            </div>
            <aside className="sum-panel">
              <h3>Your 3-event bundle</h3>
              <div className="sum-row">
                <span>Booked one by one</span>
                <b>{fmt(separate)}</b>
              </div>
              <div className="sum-row">
                <span>As one bundle</span>
                <b>{fmt(total)}</b>
              </div>
              <div>
                <span className="save-chip">
                  {saving > 0
                    ? `You save ${fmt(saving)} (${pct}% bundle offer)`
                    : "Book 2+ events together to unlock the bundle saving"}
                </span>
              </div>
              <div className="sum-row">
                <span>Advance to lock all 3 dates (25%)</span>
                <b>{fmt(advance)}</b>
              </div>
              <div className="sum-row">
                <span>Balance across your events</span>
                <b>{fmt(total - advance)}</b>
              </div>
              <div className="sum-row">
                <span>Same senior artist</span>
                <b>All 3 events</b>
              </div>
              <p className="sum-note">
                One advance holds all three dates together — no re-booking between events, and the same senior artist
                across your whole shaadi. Bundle terms confirmed by the salon on WhatsApp.
              </p>
              <a className="btn btn-wa" href={waLink(branch.wa, msg)} target="_blank" rel="noopener">
                Send the bundle on WhatsApp
              </a>
              <div className="sum-callrow">
                <a href={`tel:${branch.tel}`}>Call the branch</a>
                <a className="dark" href="#datelock">
                  Check dates first
                </a>
              </div>
              <div className="sum-trust">
                <span>★ 4.8 Google</span>
                <span>One booking, 3 dates</span>
                <span>No hidden charges</span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
