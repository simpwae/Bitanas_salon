"use client";

import { useEffect, useMemo, useState } from "react";
import { BUILD_DEFAULT_SEL, buildItems } from "@/data/booking";
import { useSite } from "../SiteContext";
import { fmt, fmtDate, fmtTime, parseInputDate } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";

export function Build() {
  const { branch, branchName, dlEvent, dlDate, dlSlot, setLastBuild } = useSite();
  const [sel, setSel] = useState<Record<string, boolean>>(BUILD_DEFAULT_SEL);
  const items = useMemo(() => buildItems(branch), [branch]);

  const picked = items.filter((o) => sel[o.id]);
  const total = picked.reduce((s, o) => s + o.price, 0);
  const mins = picked.reduce((s, o) => s + o.mins, 0);
  const names = picked.map((o) => o.name);
  const advance = Math.round(total * 0.25);

  useEffect(() => {
    setLastBuild({ total, mins, names });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [total, mins, names.join(","), setLastBuild]);

  const msg = names.length
    ? `Hi Bitana's! My look (${branchName}): ${names.join(", ")}. Total so far ${fmt(total)}, about ${fmtTime(mins)}. Please confirm prices and slots.`
    : "Hi Bitana's! I want help building my look. Please advise.";

  return (
    <section id="build">
      <div className="wrap">
        <div className="sec-head">
          <span className="no">05</span>
          <div>
            <h2>Build My Look</h2>
            <p>
              Stack the services you actually want. The total and the total time update as you tap — then one WhatsApp
              message sends the whole list.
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
                  onClick={() => setSel((s) => ({ ...s, [o.id]: !s[o.id] }))}
                >
                  <span className="tick">✓</span>
                  <span className="nm">
                    <b>{o.name}</b>
                    <span>
                      {o.note} · {fmtTime(o.mins)}
                    </span>
                  </span>
                  <span className="pr">
                    {o.from ? "from " : ""}
                    {fmt(o.price)}
                  </span>
                </button>
              ))}
            </div>
            <aside className="sum-panel">
              <h3>Your look, so far</h3>
              <div className="sum-row">
                <span>
                  {dlEvent} · {branchName} branch
                </span>
                <b>{dlDate ? `${fmtDate(parseInputDate(dlDate))} · ${dlSlot}` : "Pick a date above"}</b>
              </div>
              <div>
                {picked.length === 0 ? (
                  <p className="sum-note">Nothing picked yet — tap services on the left and watch your total build.</p>
                ) : (
                  picked.map((o) => (
                    <div className="sum-row" key={o.id}>
                      <span>{o.name}</span>
                      <b>
                        {o.from ? "from " : ""}
                        {fmt(o.price)}
                      </b>
                    </div>
                  ))
                )}
              </div>
              <div className="sum-row">
                <span>Total time in salon</span>
                <b>{fmtTime(mins)}</b>
              </div>
              <div className="sum-row">
                <span>Advance to book (25%)</span>
                <b>{fmt(advance)}</b>
              </div>
              <div className="sum-row">
                <span>Balance on the day</span>
                <b>{fmt(total - advance)}</b>
              </div>
              <div className="sum-total">
                <span className="lbl">Total</span>
                <span className="val">{fmt(total)}</span>
              </div>
              <p className="sum-note">
                Prices marked &quot;from&quot; are starting prices from the public listings — the salon confirms your
                final number on WhatsApp before you come in.
              </p>
              <a className="btn btn-wa" href={waLink(branch.wa, msg)} target="_blank" rel="noopener">
                Send my look on WhatsApp
              </a>
              <div className="sum-callrow">
                <a href={`tel:${branch.tel}`}>Call {branchName}</a>
                <a className="dark" href="#branches">
                  Both branches
                </a>
              </div>
              <div className="sum-trust">
                <span>★ 4.8 Google</span>
                <span>Same artist promise</span>
                <span>No hidden charges</span>
                <span>Price in writing</span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
