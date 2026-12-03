"use client";

import { useEffect, useRef, useState } from "react";
import { useSite } from "../SiteContext";
import { DL_SLOTS, EVENT_KEYS, EVENT_LABEL, slotData, type WhenKey } from "@/data/booking";
import type { BranchName } from "@/data/branches";
import { fmt, fmtDate, parseInputDate } from "@/lib/format";
import { waLink } from "@/lib/whatsapp";
import { isoOf, statusFor, type DateStatus } from "@/lib/booking";

const AV_LABEL: Record<DateStatus, [string, string]> = {
  open: ["Open", "av-open"],
  few: ["Few left", "av-few"],
  taken: ["Taken", "av-taken"],
};

export function DateLock() {
  const { branch, branchName, setBranch, dlEvent, setDlEvent, dlDate, setDlDate, dlSlot, setDlSlot } = useSite();
  const [when, setWhen] = useState<WhenKey>("Today");
  const dateInputRef = useRef<HTMLInputElement>(null);
  // Source: dlDate.min = isoOf(new Date()) — set on mount, off the prerender path.
  useEffect(() => {
    if (dateInputRef.current) dateInputRef.current.min = isoOf(new Date());
  }, []);

  const price = branch.bridal[dlEvent];
  const advance = Math.round(price * 0.25);

  /* ---- right card: the lock result (source renderDl) ---- */
  let result: React.ReactNode;
  if (!dlDate) {
    result = <p style={{ fontWeight: 600 }}>Pick a date on the left and your lock details appear here.</p>;
  } else {
    const d = parseInputDate(dlDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (d < today) {
      result = <p style={{ fontWeight: 700 }}>That date has passed. Pick a date ahead of today and we will check it.</p>;
    } else {
      const st = statusFor(dlDate, dlEvent);
      let pill: React.ReactNode;
      let note: React.ReactNode;
      if (st === "open") {
        pill = (
          <span className="status-pill st-open">
            <span className="dot"></span>Open — this date is free
          </span>
        );
        note = "Pay the advance and it is held in your name today.";
      } else if (st === "few") {
        pill = (
          <span className="status-pill st-few">
            <span className="dot"></span>Few slots left on this date
          </span>
        );
        note = "Another bride is asking about this date. The advance decides who gets it.";
      } else {
        let alt: Date | null = null;
        for (let k = 1; k <= 21; k++) {
          const nd = new Date(d);
          nd.setDate(nd.getDate() + k);
          if (statusFor(isoOf(nd), dlEvent) !== "taken") {
            alt = nd;
            break;
          }
        }
        pill = (
          <span className="status-pill st-taken">
            <span className="dot"></span>Taken — this date is booked
          </span>
        );
        note = alt ? (
          <>
            Nearest open date: <b>{fmtDate(alt)}</b>. Tap below and we will hold that one, or ask us about a waitlist.
          </>
        ) : (
          "Ask us about the waitlist for this date."
        );
      }
      const msg = `Hi Bitana's! I want to lock ${dlEvent} on ${fmtDate(d)} at the ${branchName} branch. Price ${fmt(price)}, advance ${fmt(advance)}. Please confirm my date.`;
      result = (
        <>
          {pill}
          <div className="dl-rows">
            <div className="row">
              <span>
                {EVENT_LABEL[dlEvent]} · {branchName}
              </span>
              <b>{fmt(price)}</b>
            </div>
            <div className="row">
              <span>Date</span>
              <b>{fmtDate(d)}</b>
            </div>
            <div className="row">
              <span>Advance to lock (25%)</span>
              <b>{fmt(advance)}</b>
            </div>
            <div className="row">
              <span>Balance on the day</span>
              <b>{fmt(price - advance)}</b>
            </div>
          </div>
          <div className="dl-rules">
            <b>The rules, in plain words:</b> one date move is free up to 7 days before. Inside 7 days, your advance
            moves only if the new date is open. Refund terms are confirmed by the salon in writing before you pay — ask
            in the same chat.
          </div>
          <p style={{ fontWeight: 600, margin: "0 0 10px" }}>{note}</p>
          {st === "taken" ? (
            <a
              className="btn btn-wa"
              target="_blank"
              rel="noopener"
              href={waLink(
                branch.wa,
                `Hi Bitana's! ${dlEvent} on ${fmtDate(d)} (${branchName}) is taken. Please check the nearest open date or waitlist for me.`,
              )}
            >
              Ask about this date on WhatsApp
            </a>
          ) : (
            <a className="btn btn-wa" target="_blank" rel="noopener" href={waLink(branch.wa, msg)}>
              Lock {fmtDate(d)} on WhatsApp
            </a>
          )}
        </>
      );
    }
  }

  /* ---- availability rows + breakdown (source renderDlExtras; hidden for empty/past dates, as in the source) ---- */
  const showExtras = (() => {
    if (!dlDate) return false;
    const d = parseInputDate(dlDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d >= today;
  })();

  return (
    <section id="datelock">
      <div className="wrap">
        <div className="datelock grain">
          <div className="datelock-in">
            <div className="sec-head">
              <span className="no">02</span>
              <div>
                <h2>
                  Date Lock. Your wedding date <em style={{ fontStyle: "normal" }}>is</em> the booking.
                </h2>
                <p>
                  Pick your event and your date. If it is open, a 25% advance holds it in your name. Lock it before
                  someone else does.
                </p>
              </div>
            </div>
            <div className="event-chips" role="group" aria-label="Event type">
              {EVENT_KEYS.map((key) => (
                <button key={key} type="button" aria-pressed={dlEvent === key} onClick={() => setDlEvent(key)}>
                  {key}
                </button>
              ))}
            </div>
            <div className="dl-grid">
              <div className="dl-card">
                <h3>1 · Your date &amp; branch</h3>
                <label htmlFor="dlDate">Event date</label>
                <input
                  type="date"
                  id="dlDate"
                  ref={dateInputRef}
                  value={dlDate}
                  onChange={(e) => setDlDate(e.target.value)}
                />
                <div className="dl-branch" role="group" aria-label="Branch">
                  {(["Peshawar", "Islamabad"] as BranchName[]).map((b) => (
                    <button key={b} type="button" aria-pressed={branchName === b} onClick={() => setBranch(b)}>
                      {b === "Peshawar" ? "Peshawar · Hayatabad" : "Islamabad"}
                    </button>
                  ))}
                </div>
                <span className="dl-sub">Your event</span>
                <div className="dl-ev-pills" role="group" aria-label="Event type in card">
                  {EVENT_KEYS.map((key) => (
                    <button key={key} type="button" aria-pressed={dlEvent === key} onClick={() => setDlEvent(key)}>
                      {key}
                    </button>
                  ))}
                </div>
                <span className="dl-sub">Around your date</span>
                <div className="dl-avail">
                  {showExtras &&
                    [0, 1, 2].map((k) => {
                      const nd = parseInputDate(dlDate);
                      nd.setDate(nd.getDate() + k);
                      const st = statusFor(isoOf(nd), dlEvent);
                      return (
                        <div className="av-row" key={k}>
                          <span className="av-date">
                            {k === 0 ? "Your date · " : ""}
                            {fmtDate(nd)}
                          </span>
                          <span className={`av-chip ${AV_LABEL[st][1]}`}>{AV_LABEL[st][0]}</span>
                        </div>
                      );
                    })}
                </div>
                <span className="dl-sub">Pick your slot time</span>
                <div className="dl-slots" role="group" aria-label="Slot time">
                  {DL_SLOTS.map((s) => (
                    <button
                      key={s.value}
                      type="button"
                      aria-pressed={dlSlot === s.value}
                      onClick={() => setDlSlot(s.value)}
                    >
                      {s.label}
                    </button>
                  ))}
                </div>
                <span className="dl-sub">What you pay, and when</span>
                <div className="dl-break">
                  {showExtras && (
                    <>
                      <div className="row">
                        <span>
                          {EVENT_LABEL[dlEvent]} · {branchName}
                        </span>
                        <b>{fmt(price)}</b>
                      </div>
                      <div className="row">
                        <span>Advance today (25%) · slot {dlSlot}</span>
                        <b>{fmt(advance)}</b>
                      </div>
                      <div className="row total">
                        <span>Balance on the day</span>
                        <b>{fmt(price - advance)}</b>
                      </div>
                    </>
                  )}
                </div>
                <p className="fineprint" style={{ margin: "12px 0 0" }}>
                  Shaadi season dates go first — December and January Baraats are usually claimed weeks ahead.
                </p>
              </div>
              <div className="dl-card">
                <h3>2 · Your lock</h3>
                <div>{result}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="slotfinder">
          <h3>Just need a chair this week?</h3>
          <p className="fineprint" style={{ margin: 0 }}>
            Haircuts, colour, nails, party makeup — grab the next open slot and hold it on WhatsApp. No account, no
            form.
          </p>
          <div className="slot-btns" role="group" aria-label="When">
            {(["Today", "Tomorrow", "Weekend"] as WhenKey[]).map((w) => (
              <button key={w} type="button" aria-pressed={when === w} onClick={() => setWhen(w)}>
                {w === "Weekend" ? "This weekend" : w}
              </button>
            ))}
          </div>
          <div className="slots">
            {slotData(branch)[when].map((s) => {
              const msg = `Hi Bitana's! Please hold the ${s.t} slot (${when.toLowerCase()}) for ${s.svc} at ${s.price}, ${branchName} branch.`;
              return (
                <div className="slot" key={s.t + s.svc}>
                  <span className="t">{s.t}</span>
                  <span className="meta">
                    <b>{s.svc}</b> · {branchName}
                    <br />
                    {s.detail} · {s.price}
                  </span>
                  <a href={waLink(branch.wa, msg)} target="_blank" rel="noopener">
                    Hold it
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
