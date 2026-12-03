"use client";

import { BRANCHES } from "@/data/branches";
import { EVENT_LABEL } from "@/data/booking";
import { PITCH_ITEMS } from "@/data/content";
import { useSite } from "../SiteContext";
import { fmt, fmtDate, fmtTime, parseInputDate } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";

/** Final CTA — the source's updateFinal() summary, driven by Date Lock + Build My Look state. */
export function FinalBooking() {
  const { branch, branchName, dlEvent, dlDate, dlSlot, lastBuild } = useSite();
  const price = branch.bridal[dlEvent];
  const total = lastBuild.total > 0 ? lastBuild.total : price;
  const adv = Math.round(total * 0.25);
  const services = lastBuild.names.length ? lastBuild.names.join(", ") : EVENT_LABEL[dlEvent];
  const dateLabel = dlDate ? fmtDate(parseInputDate(dlDate)) : "to confirm";
  const msg = `Hi Bitana's! My look summary — Event: ${dlEvent}, Date: ${dlDate ? dateLabel : "to confirm"}, Branch: ${branchName}, Slot: ${dlSlot}, Services: ${services}, Total: ${fmt(total)}, Advance: ${fmt(adv)}. Please confirm my booking.`;
  const p = BRANCHES.Peshawar;
  const i = BRANCHES.Islamabad;

  return (
    <>
      <section>
        <div className="wrap">
          <div className="final grain">
            <span className="hero-tag">December &amp; January dates move fast</span>
            <h2>
              Your date is open
              <br />
              until it isn&apos;t.
            </h2>
            <p>
              Check it now, hold it with 25%, and plan the rest of your shaadi in peace. Two minutes on WhatsApp — no
              account, no form, no phone tag.
            </p>
            <div className="final-grid">
              <div className="final-card">
                <h3>Your look summary</h3>
                <div className="fr">
                  <span>Event</span>
                  <b>{dlEvent}</b>
                </div>
                <div className="fr">
                  <span>Date</span>
                  <b>{dlDate ? dateLabel : "Pick a date in Date Lock"}</b>
                </div>
                <div className="fr">
                  <span>Branch</span>
                  <b>
                    {branchName} · {branch.shortArea}
                  </b>
                </div>
                <div className="fr">
                  <span>Slot</span>
                  <b>{dlSlot}</b>
                </div>
                <div className="fr">
                  <span>Services picked</span>
                  <b>{services}</b>
                </div>
                <div className="fr">
                  <span>Time needed</span>
                  <b>{lastBuild.mins > 0 ? fmtTime(lastBuild.mins) : "See Build My Look"}</b>
                </div>
                <div className="fr">
                  <span>Advance (25%)</span>
                  <b>{fmt(adv)}</b>
                </div>
                <div className="fr">
                  <span>Total</span>
                  <b>{fmt(total)}</b>
                </div>
              </div>
              <div className="final-actions">
                <a className="btn btn-wa" href={waLink(branch.wa, msg)} target="_blank" rel="noopener">
                  Send my look on WhatsApp
                </a>
                <a className="btn btn-gold" href={`tel:${branch.tel}`}>
                  Call the branch
                </a>
                <a className="btn btn-outline" href="#datelock" style={{ background: "#fff" }}>
                  Check my date first
                </a>
                <div className="phones">
                  Peshawar · <a href={`tel:${p.tel}`}>{p.telDisplay}</a>
                  <br />
                  Islamabad · <a href={`tel:${i.tel}`}>{i.telDisplay}</a>
                  <br />
                  WhatsApp goes to the branch you picked at the top — Peshawar or Islamabad.
                </div>
              </div>
            </div>
            <div className="final-trust">
              <span>
                ★ 4.8 on Google<small>The Peshawar rating brides already check</small>
              </span>
              <span>
                Same artist promise<small>Your trial artist does your Baraat</small>
              </span>
              <span>
                No hidden charges<small>Extras quoted in writing, first</small>
              </span>
              <span>
                Price promise<small>The price you see is the price you pay</small>
              </span>
            </div>
            <div className="final-branches">
              <div className="final-branch">
                <b>Peshawar — Hayatabad</b>
                Flat 6, Block B, Zangal Market, Sector F8, Phase 6, Hayatabad · <a href={`tel:${p.tel}`}>{p.telDisplay}</a> · ★
                4.8
              </div>
              <div className="final-branch">
                <b>Islamabad — Bahria Enclave</b>
                Embassy Gardens Plaza, Sector C1, Bahria Enclave · <a href={`tel:${i.tel}`}>{i.telDisplay}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pitch strip — a visible section in the source, addressed to the Bitana's team. See MIGRATION_NOTES.md. */}
      <section style={{ paddingTop: 6 }}>
        <div className="wrap">
          <div className="pitch grain">
            <span className="pitch-tag">For the Bitana&apos;s team · the pitch</span>
            <h2>What we found on the current site</h2>
            <div className="pitch-grid">
              {PITCH_ITEMS.map((item) => (
                <div className={`pitch-item${item.alert ? " alert" : ""}`} key={item.title}>
                  <b>{item.title}</b>
                  <p>{item.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
