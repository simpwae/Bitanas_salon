import { FAQS } from "@/data/content";

export function Faq() {
  return (
    <section id="faq">
      <div className="wrap">
        <div className="sec-head">
          <span className="no">10</span>
          <div>
            <h2>Asked before every booking</h2>
            <p>The money questions, answered straight. Anything else — ask on WhatsApp and get it in writing.</p>
          </div>
        </div>
        <div className="faq">
          {FAQS.map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>
                <span className="q-no">Q{i + 1}</span> {f.q}
                <span className="plus">+</span>
              </summary>
              <div className="ans" dangerouslySetInnerHTML={{ __html: f.a }} />
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
