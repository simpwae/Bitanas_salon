/* eslint-disable @next/next/no-img-element */
"use client";

import type { ReactNode } from "react";
import { PRICE_CARDS } from "@/data/services";
import { useSite } from "../SiteContext";
import { Wa } from "../Wa";
import { fmt } from "@/lib/format";

function Card({
  id,
  priceLine,
  children,
  waMsg,
}: {
  id: string;
  priceLine: ReactNode;
  children: ReactNode;
  waMsg: string;
}) {
  const c = PRICE_CARDS[id];
  return (
    <article className={`pcard${c.feature ? " feature" : ""}`}>
      <div className="ph">
        <img src={c.img} alt={c.alt} loading="lazy" />
        <span className="tag">{c.tag}</span>
      </div>
      <div className="bd">
        <h3>{c.title}</h3>
        <div className="price">{priceLine}</div>
        <ul>{children}</ul>
        <div className="foot">
          <span className="dur">{c.duration}</span>
          <Wa msg={waMsg}>Book</Wa>
        </div>
      </div>
    </article>
  );
}

function Html({ html }: { html: string }) {
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Prices() {
  const { branch } = useSite();
  const bd = branch.bridal;

  return (
    <section id="prices">
      <div className="wrap">
        <div className="sec-head">
          <span className="no">03</span>
          <div>
            <h2>
              Honest prices. <span className="u-urdu">مہندی</span> Everything written down.
            </h2>
            <p>
              Every card says the price, what is included, what costs extra and how long it takes. If a price depends on
              your hair length, it says so — before you sit down, not after.
            </p>
          </div>
          <a className="btn btn-gulab cta-mini" href="#build">
            Build my look
          </a>
        </div>
        <p className="branch-note">{branch.note}</p>
        <div className="price-grid">
          <Card
            id="baraat"
            priceLine={
              <>
                <span>{fmt(bd.Baraat)}</span> <small>makeup only</small>
              </>
            }
            waMsg={`Hi Bitana's! I want Baraat makeup (${fmt(bd.Baraat)}). Please share what is included and the open dates.`}
          >
            <li>
              <Html html={branch.baraatInc1} />
            </li>
            <li>
              <Html html={branch.baraatInc2} />
            </li>
            <li className="extra">
              <span>
                <b>Extra:</b>&nbsp;trials and out-of-salon travel are quoted separately, in writing
              </span>
            </li>
          </Card>

          <Card
            id="walima"
            priceLine={<span>{fmt(bd.Walima)}</span>}
            waMsg={`Hi Bitana's! I want Walima makeup (${fmt(bd.Walima)}). Please share the open dates.`}
          >
            <li>
              <span>
                <b>Included:</b>&nbsp;soft bridal makeup, hairstyling, dupatta setting, lashes
              </span>
            </li>
            <li>
              <span>
                <b>Good to know:</b>&nbsp;same senior artist as your trial
              </span>
            </li>
            <li className="extra">
              <span>
                <b>Extra:</b>&nbsp;pre-bridal services priced per service, from the cards below
              </span>
            </li>
          </Card>

          <Card
            id="nikkah"
            priceLine={<span>{fmt(bd.Nikkah)}</span>}
            waMsg={`Hi Bitana's! I want Nikkah makeup (${fmt(bd.Nikkah)}). Please share the open dates.`}
          >
            <li>
              <span>
                <b>Included:</b>&nbsp;fresh, soft makeup, hairstyling, dupatta setting
              </span>
            </li>
            <li>
              <span>
                <b>Good to know:</b>&nbsp;photographs beautifully in daylight functions
              </span>
            </li>
            <li className="extra">
              <span>
                <b>Extra:</b>&nbsp;mehndi design from Rs. 700 if you want it the same week
              </span>
            </li>
          </Card>

          <Card
            id="mehndi"
            priceLine={
              <>
                <span>{fmt(bd.Mehndi)}</span> <small>makeup</small>
              </>
            }
            waMsg={`Hi Bitana's! I want Mehndi makeup (${fmt(bd.Mehndi)}) and a mehndi design. Please share details.`}
          >
            <li>
              <span>
                <b>Included:</b>&nbsp;mehndi-day makeup and hairstyling
              </span>
            </li>
            <li>
              <span>
                <b>Design:</b>&nbsp;full bridal mehndi Rs. 10,000–12,000; smaller designs Rs. 700–2,000 by coverage
              </span>
            </li>
            <li className="extra">
              <span>
                <b>Extra:</b>&nbsp;full-arm and feet coverage quoted from a photo of the design
              </span>
            </li>
          </Card>

          <Card id="party" priceLine={<span>{branch.partyCard}</span>} waMsg={branch.partyWa}>
            <li>
              <Html html={branch.partyInc1} />
            </li>
            <li>
              <Html html={branch.partyInc2} />
            </li>
            <li className="extra">
              <span>
                <b>Extra:</b>&nbsp;lashes beyond the standard set, quoted first
              </span>
            </li>
          </Card>

          <Card
            id="cut"
            priceLine={
              <>
                <span>{branch.cutPrice}</span> <small>haircut + blow dry</small>
              </>
            }
            waMsg="Hi Bitana's! I want a haircut / hair colour. Please share prices for my hair length."
          >
            <li>
              <Html html={branch.cutLine} />
            </li>
            <li>
              <span>
                <b>Full head dye:</b>&nbsp;Rs. 6,000–15,000 by length and shade
              </span>
            </li>
            <li className="extra">
              <span>
                <b>Extra:</b>&nbsp;lightening and fashion shades priced after a strand check
              </span>
            </li>
          </Card>

          <Card
            id="keratin"
            priceLine={
              <>
                Rs. 15,000–32,000 <small>keratin</small>
              </>
            }
            waMsg="Hi Bitana's! I want a keratin / hair botox treatment. Please confirm the price for my hair length."
          >
            <li>
              <span>
                <b>Keratin:</b>&nbsp;priced by length — see the ladder below
              </span>
            </li>
            <li>
              <span>
                <b>Hair Botox:</b>&nbsp;Rs. 12,000–25,000 by length — see the ladder below
              </span>
            </li>
            <li className="extra">
              <span>
                <b>Extra:</b>&nbsp;nothing hidden — aftercare products are optional and priced on the shelf
              </span>
            </li>
          </Card>

          <Card id="nails" priceLine={<>Rs. 500–1,000</>} waMsg="Hi Bitana's! I want nail art (Rs. 500–1,000). What slots are open?">
            <li>
              <span>
                <b>Included:</b>&nbsp;shaping, base, design on all ten nails
              </span>
            </li>
            <li>
              <span>
                <b>Price depends on:</b>&nbsp;design detail — simple to full hand-painted
              </span>
            </li>
            <li className="extra">
              <span>
                <b>Extra:</b>&nbsp;extensions and stones quoted from your reference photo
              </span>
            </li>
          </Card>

          <Card
            id="mehndiOnly"
            priceLine={<>Rs. 700–2,000</>}
            waMsg="Hi Bitana's! I want a mehndi design (Rs. 700–2,000). Please share designs and slots."
          >
            <li>
              <span>
                <b>Included:</b>&nbsp;both hands, front design, natural cone
              </span>
            </li>
            <li>
              <span>
                <b>Price depends on:</b>&nbsp;coverage — fingers only to full bridal
              </span>
            </li>
            <li className="extra">
              <span>
                <b>Extra:</b>&nbsp;back-of-hand and feet designs added per area
              </span>
            </li>
          </Card>

          <Card
            id="hydra"
            priceLine={
              <>
                Rs. 6,000 <small>hydra facial basic</small>
              </>
            }
            waMsg="Hi Bitana's! I want a hydra facial / lashes. Please share slots and confirm prices."
          >
            <li>
              <span>
                <b>Hydra Facial:</b>&nbsp;Basic Rs. 6,000 · Advance Rs. 8,000
              </span>
            </li>
            <li>
              <span>
                <b>Lash extensions:</b>&nbsp;Classic Rs. 7,000 · Hybrid Rs. 8,000 · Volume Rs. 9,000 · Mega Volume Rs.
                10,000
              </span>
            </li>
            <li className="extra">
              <span>
                <b>Lash lift:</b>&nbsp;Rs. 4,000 — your own lashes, lifted
              </span>
            </li>
          </Card>
        </div>
        <p className="fineprint" style={{ marginTop: 12 }}>
          Prices from Bitana&apos;s own published price lists. If a price ever differs at the salon, the written quote
          on your WhatsApp chat is the one that counts — ask for it before you travel.
        </p>
      </div>
    </section>
  );
}
