"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type SVGProps } from "react";

type GuideId = "appointments" | "pricing" | "bridal";

type GuideItem = {
  id: GuideId;
  number: string;
  navigationLabel: string;
  category: string;
  question: string;
  answer: string;
  actionLabel: string;
  actionHref: string;
  illustration: "calendar" | "pricing" | "bridal";
};

const GUIDE_ITEMS: GuideItem[] = [
  {
    id: "appointments",
    number: "01",
    navigationLabel: "Appointment requests",
    category: "Appointments",
    question: "How do I request an appointment?",
    answer: "Choose a branch and send the team a WhatsApp message with your preferred service and date. The team will confirm availability with you.",
    actionLabel: "Plan your visit",
    actionHref: "#booking",
    illustration: "calendar",
  },
  {
    id: "pricing",
    number: "02",
    navigationLabel: "Service pricing",
    category: "Service pricing",
    question: "How can I check the price?",
    answer: "Ask the branch for a current quote, including the services you would like and any details that may affect the price.",
    actionLabel: "Enquire about pricing",
    actionHref: "#locations",
    illustration: "pricing",
  },
  {
    id: "bridal",
    number: "03",
    navigationLabel: "Bridal consultations",
    category: "Bridal consultations",
    question: "Can I discuss a bridal look first?",
    answer: "Share your occasion, ideas and preferred date with the team when you get in touch.",
    actionLabel: "Discuss your bridal look",
    actionHref: "#booking",
    illustration: "bridal",
  },
];

function ArrowIcon(props: SVGProps<SVGSVGElement>) {
  return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}><path d="M3 10h12M11 5l5 5-5 5" /></svg>;
}

function CalendarIllustration() {
  return <svg className="beauty-guide__illustration beauty-guide__illustration--calendar" viewBox="0 0 240 230" fill="none" aria-hidden="true">
    <g className="beauty-guide__line beauty-guide__line--main"><rect x="61" y="35" width="118" height="138" rx="2" /><path d="M61 72h118M91 22v27M149 22v27M88 99h18M117 99h18M146 99h8M88 126h18M117 126h18" /><path className="beauty-guide__check" d="m146 130 10 10 22-27" /></g>
    <g className="beauty-guide__botanical"><path d="M61 156c-17 3-31 16-39 38M48 172c-10-3-19-1-27 7 8 7 18 7 27-7ZM65 151c-3-12 1-23 12-31 5 12 .4 24-12 31Z" /></g>
  </svg>;
}

function PricingIllustration() {
  return <svg className="beauty-guide__illustration beauty-guide__illustration--pricing" viewBox="0 0 240 230" fill="none" aria-hidden="true">
    <g className="beauty-guide__line beauty-guide__line--main"><path d="M73 25h74l23 23v145H73V25Z" /><path d="M147 25v24h23M96 79h52M96 105h52M96 131h34M96 157h47" /></g>
    <g className="beauty-guide__botanical"><path d="M171 155c21-10 34-26 39-48M181 142c9 1 17 6 21 16-10 3-18-2-21-16ZM193 124c8-6 17-7 25-2-4 9-13 12-25 2Z" /></g>
  </svg>;
}

function BridalIllustration() {
  return <svg className="beauty-guide__illustration beauty-guide__illustration--bridal" viewBox="0 0 240 230" fill="none" aria-hidden="true">
    <g className="beauty-guide__line beauty-guide__line--main"><path d="M113 201c1-52 8-93 35-135" /><path d="M127 151c-17-4-27-14-31-30 17 0 29 10 31 30ZM137 123c13-12 27-14 42-7-9 15-24 18-42 7ZM119 177c-15 0-26 7-33 20 15 5 28-2 33-20Z" /></g>
    <g className="beauty-guide__bloom"><path d="M147 67c-20-8-28-22-25-41 19 3 29 16 25 41ZM147 67c-1-21 9-34 29-39 5 20-4 34-29 39ZM147 67c15-14 31-15 45-4-11 16-27 17-45 4ZM147 67c18 9 24 24 17 42-18-7-24-21-17-42ZM147 67c-7 19-21 27-40 22 5-19 18-27 40-22Z" /><circle cx="147" cy="67" r="5" /></g>
  </svg>;
}

function Illustration({ type }: { type: GuideItem["illustration"] }) {
  if (type === "calendar") return <CalendarIllustration />;
  if (type === "pricing") return <PricingIllustration />;
  return <BridalIllustration />;
}

export function BeautyGuide() {
  const [selectedId, setSelectedId] = useState<GuideId>(GUIDE_ITEMS[0].id);
  const [entered, setEntered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const uid = useId();
  const selectedIndex = GUIDE_ITEMS.findIndex((item) => item.id === selectedId);
  const selectedItem = GUIDE_ITEMS[selectedIndex];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setEntered(true);
        observer.disconnect();
      }
    }, { threshold: 0.18 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  const select = (id: GuideId) => setSelectedId(id);
  const moveFocus = (nextIndex: number) => {
    const normalized = (nextIndex + GUIDE_ITEMS.length) % GUIDE_ITEMS.length;
    const nextItem = GUIDE_ITEMS[normalized];
    select(nextItem.id);
    tabRefs.current[normalized]?.focus();
  };
  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") { event.preventDefault(); moveFocus(index + 1); }
    if (event.key === "ArrowUp" || event.key === "ArrowLeft") { event.preventDefault(); moveFocus(index - 1); }
    if (event.key === "Home") { event.preventDefault(); moveFocus(0); }
    if (event.key === "End") { event.preventDefault(); moveFocus(GUIDE_ITEMS.length - 1); }
  };

  return <section ref={sectionRef} className="beauty-guide wrap" id="questions" data-entered={entered || undefined}>
    <header className="beauty-guide__heading">
      <p className="beauty-guide__eyebrow">Here to help</p>
      <h2>Your visit, made simple.</h2>
      <p>Everything you might want to know.</p>
    </header>
    <div className="beauty-guide__desktop">
      <div className="beauty-guide__tabs" role="tablist" aria-label="Before you visit">
        {GUIDE_ITEMS.map((item, index) => {
          const selected = item.id === selectedId;
          return <button key={item.id} ref={(node) => { tabRefs.current[index] = node; }} className={`beauty-guide__tab${selected ? " is-selected" : ""}`} type="button" role="tab" id={`${uid}-${item.id}-tab`} aria-selected={selected} aria-controls={`${uid}-${item.id}-panel`} tabIndex={selected ? 0 : -1} onClick={() => select(item.id)} onKeyDown={(event) => onTabKeyDown(event, index)}>
            <span className="beauty-guide__number">{item.number}</span><span className="beauty-guide__label">{item.navigationLabel}</span><ArrowIcon />
          </button>;
        })}
      </div>
      <AnswerPanel item={selectedItem} id={`${uid}-${selectedItem.id}-panel`} labelledBy={`${uid}-${selectedItem.id}-tab`} />
    </div>
    <div className="beauty-guide__mobile">
      {GUIDE_ITEMS.map((item) => {
        const selected = item.id === selectedId;
        const panelId = `${uid}-${item.id}-accordion-panel`;
        return <article className={`beauty-guide__accordion-item${selected ? " is-selected" : ""}`} key={item.id}>
          <h3><button type="button" aria-expanded={selected} aria-controls={panelId} onClick={() => select(item.id)}><span className="beauty-guide__number">{item.number}</span><span>{item.navigationLabel}</span><ArrowIcon /></button></h3>
          {selected && <div id={panelId} className="beauty-guide__mobile-panel"><AnswerContent item={item} /></div>}
        </article>;
      })}
    </div>
  </section>;
}

function AnswerPanel({ item, id, labelledBy }: { item: GuideItem; id: string; labelledBy: string }) {
  return <section className="beauty-guide__panel" role="tabpanel" id={id} aria-labelledby={labelledBy} tabIndex={0}>
    <AnswerContent item={item} />
  </section>;
}

function AnswerContent({ item }: { item: GuideItem }) {
  return <div className="beauty-guide__answer" key={item.id}>
    <div className="beauty-guide__copy">
      <p className="beauty-guide__category">{item.category}</p>
      <h3>{item.question}</h3>
      <p>{item.answer}</p>
      <a className="beauty-guide__action" href={item.actionHref}>{item.actionLabel} <ArrowIcon /></a>
    </div>
    <Illustration type={item.illustration} />
  </div>;
}
