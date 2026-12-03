import { PROMISES, TIMELINE } from "@/data/content";

export function Morning() {
  return (
    <section id="morning">
      <div className="wrap">
        <div className="sec-head">
          <span className="no">08</span>
          <div>
            <h2>Your Baraat morning, hour by hour</h2>
            <p>You should know exactly when you will be ready — the baraat will not wait, and neither do we.</p>
          </div>
          <a className="btn btn-gulab cta-mini" href="#datelock">
            Start my timeline
          </a>
        </div>
        <div className="timeline" role="list">
          {TIMELINE.map((s, i) => (
            <div className="tl-step" role="listitem" key={s.time}>
              <div className="tl-dot">{i + 1}</div>
              <span className="tm">{s.time}</span>
              <b>{s.title}</b>
              <span>{s.text}</span>
            </div>
          ))}
        </div>
        <div className="promise-grid">
          {PROMISES.map((p) => (
            <div className="promise" key={p.title}>
              <b>{p.title}</b>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
