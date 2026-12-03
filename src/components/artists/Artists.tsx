import { ARTISTS } from "@/data/content";

export function Artists() {
  return (
    <section id="artists">
      <div className="wrap">
        <div className="sec-head">
          <span className="no">09</span>
          <div>
            <h2>The chairs you&apos;ll sit in</h2>
            <p>
              Real people do this work. Names and portraits of Bitana&apos;s own team slot in here — the roles below are
              the chairs every bride books.
            </p>
          </div>
        </div>
        <div className="artist-grid">
          {ARTISTS.map((a) => (
            <article className="artist" key={a.role}>
              <div className="face">
                <div className="mono">{a.mono}</div>
                <span className="ph-note">Photo · Bitana&apos;s team</span>
              </div>
              <div className="bd">
                <h3>{a.role}</h3>
                <p>{a.blurb}</p>
                <div className="does">
                  {a.does.map((d) => (
                    <span key={d}>{d}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
