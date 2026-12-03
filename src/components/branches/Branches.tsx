import { BRANCHES, PESHAWAR_MAPS_URL } from "@/data/branches";

export function Branches() {
  const p = BRANCHES.Peshawar;
  const i = BRANCHES.Islamabad;
  return (
    <section id="branches">
      <div className="wrap">
        <div className="sec-head">
          <span className="no">11</span>
          <div>
            <h2>Two branches. Two price lists. One switch.</h2>
            <p>
              The branches charge differently — that is exactly why the switch at the top exists. Pick your city and
              every price on this page follows it.
            </p>
          </div>
        </div>
        <div className="branch-grid">
          <article className="branch">
            <div className="hd">
              <span>Branch 01 · Verified</span>
              <h3>Peshawar — Hayatabad</h3>
            </div>
            <div className="bd">
              <div className="row">
                <b>Address</b>
                <span>{p.address}</span>
              </div>
              <div className="row">
                <b>Phone</b>
                <span>
                  <a href={`tel:${p.tel}`}>{p.telDisplay}</a> — tap to call
                </span>
              </div>
              <div className="row">
                <b>Hours</b>
                <span>Approx. 10:30 am – 7:30 pm</span>
              </div>
              <div className="row">
                <b>Rating</b>
                <span>★ 4.8 on Google</span>
              </div>
              <div className="row">
                <b>Landmark</b>
                <span>Zangal Market, Phase 6</span>
              </div>
              <div className="acts">
                <a
                  className="btn btn-wa"
                  href="https://wa.me/923709931504?text=Hi%20Bitana's%20Peshawar!%20I%20want%20to%20book."
                  target="_blank"
                  rel="noopener"
                >
                  WhatsApp Peshawar
                </a>
                <a className="btn btn-gold" href={`tel:${p.tel}`}>
                  Call
                </a>
                <a className="btn btn-ghost" href={PESHAWAR_MAPS_URL} target="_blank" rel="noopener">
                  Directions
                </a>
              </div>
            </div>
          </article>
          <article className="branch">
            <div className="hd">
              <span>Branch 02 · Verified</span>
              <h3>Islamabad</h3>
            </div>
            <div className="bd">
              <div className="row">
                <b>Address</b>
                <span>{i.address}</span>
              </div>
              <div className="row">
                <b>Phone</b>
                <span>
                  <a href={`tel:${i.tel}`}>{i.telDisplay}</a> — tap to call
                </span>
              </div>
              <div className="row">
                <b>Hours</b>
                <span>Confirm on WhatsApp when you book</span>
              </div>
              <div className="row">
                <b>Prices</b>
                <span>Islamabad has its own list — toggle &quot;Islamabad&quot; at the top and every price on this page changes</span>
              </div>
              <div className="acts">
                <a
                  className="btn btn-wa"
                  href="https://wa.me/923339950513?text=Hi%20Bitana's%20Islamabad!%20Please%20send%20me%20the%20branch%20address%20and%20open%20slots."
                  target="_blank"
                  rel="noopener"
                >
                  WhatsApp Islamabad
                </a>
                <a className="btn btn-gold" href={`tel:${i.tel}`}>
                  Call
                </a>
                <a className="btn btn-ghost" href="#datelock">
                  Lock a date
                </a>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
