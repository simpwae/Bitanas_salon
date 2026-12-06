"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stories = [
  { key: "beauty", number: "01", title: "Beauty", description: "The art of makeup.", alt: "Pen and ink illustration of a woman having eye makeup applied" },
  { key: "elegance", number: "02", title: "Elegance", description: "Grace in every detail.", alt: "Fashion illustration of a woman in profile with a floral bridal updo" },
  { key: "individuality", number: "03", title: "Individuality", description: "Uniquely yours.", alt: "Fashion illustration of a South Asian bride wearing an embroidered dupatta and jewellery" },
] as const;

export function BridalExperience() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);
  const [entered, setEntered] = useState(false);
  const [drawn, setDrawn] = useState<string[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    section.dataset.motionReady = "true";
    const desktop = window.matchMedia("(min-width: 768px)").matches;
    const headingObserver = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setEntered(true);
      if (desktop) setDrawn(stories.map(({ key }) => key));
      headingObserver.disconnect();
    }, { threshold: 0.14, rootMargin: "0px 0px -12%" });
    headingObserver.observe(section);
    const cardObserver = desktop ? null : new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const key = entry.target.getAttribute("data-illustration");
        if (key) setDrawn((current) => current.includes(key) ? current : [...current, key]);
        cardObserver?.unobserve(entry.target);
      });
    }, { threshold: 0.24, rootMargin: "0px 0px -8%" });
    if (cardObserver) cardRefs.current.forEach((card) => card && cardObserver.observe(card));
    return () => { headingObserver.disconnect(); cardObserver?.disconnect(); delete section.dataset.motionReady; };
  }, []);

  return <section ref={sectionRef} className={`bridal-editorial ${entered ? "is-entered" : ""}`} id="bridal" aria-labelledby="bridal-title">
    <div className="bridal-editorial__inner wrap">
      <header className="bridal-editorial__intro"><p className="bridal-editorial__eyebrow">The bridal experience</p><h2 id="bridal-title">Every bride.<br /><em>A different story.</em></h2></header>
      <div className="bridal-editorial__stories">{stories.map((story, index) => <article className={`bridal-editorial__story bridal-editorial__story--${story.key} ${drawn.includes(story.key) ? "is-drawn" : ""}`} data-illustration={story.key} ref={(element) => { cardRefs.current[index] = element; }} key={story.key}>
        <div className="bridal-editorial__art"><Image src={`/images/bridal-illustration-${story.key}.webp`} alt={story.alt} fill sizes="(max-width: 767px) 90vw, 33vw" /></div>
        <div className="bridal-editorial__caption"><p><span>{story.number}</span> / {story.title}</p><small>{story.description}</small></div>
        {story.key === "individuality" && <a className="bridal-editorial__cta" href="#booking">Discover your look <span aria-hidden="true">↗</span></a>}
      </article>)}</div>
    </div>
  </section>;
}
