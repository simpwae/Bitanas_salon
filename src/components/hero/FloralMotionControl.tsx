"use client";

import { useEffect, useRef, useState } from "react";

export function FloralMotionControl() {
  const control = useRef<HTMLButtonElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const hero = control.current?.closest<HTMLElement>(".intro");
    if (!hero) return;
    let visible = true;
    const sync = () => hero.toggleAttribute("data-botanical-suspended", !visible || document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(hero);
    document.addEventListener("visibilitychange", sync);
    hero.dataset.botanicalControl = "ready";
    sync();
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      delete hero.dataset.botanicalControl;
      hero.removeAttribute("data-botanical-suspended");
      hero.removeAttribute("data-botanical-paused");
    };
  }, []);

  function toggle() {
    const hero = control.current?.closest(".intro");
    if (!hero) return;
    const next = !hero.hasAttribute("data-botanical-paused");
    hero.toggleAttribute("data-botanical-paused", next);
    setPaused(next);
  }

  return <button ref={control} type="button" className="botanical-motion-control" onClick={toggle} aria-label="Botanical motion" aria-pressed={!paused}>
    Botanical motion: {paused ? "off" : "on"}
  </button>;
}
