"use client";

import { useEffect, useRef } from "react";

export function SiteHeader() {
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    const hero = document.getElementById("hero");
    if (!header || !hero) return;

    const root = document.documentElement;
    let heroObserver: IntersectionObserver | undefined;

    function watchHero() {
      if (!header || !hero) return;
      const height = Math.ceil(header.getBoundingClientRect().height);
      root.style.setProperty("--site-header-height", `${height}px`);
      header.dataset.surface = hero.getBoundingClientRect().bottom > height ? "hero" : "solid";

      heroObserver?.disconnect();
      heroObserver = new IntersectionObserver(([entry]) => {
        header.dataset.surface = entry.isIntersecting ? "hero" : "solid";
      }, { rootMargin: `-${height}px 0px 0px 0px` });
      heroObserver.observe(hero);
    }

    watchHero();
    const headerObserver = new ResizeObserver(watchHero);
    headerObserver.observe(header);

    return () => {
      headerObserver.disconnect();
      heroObserver?.disconnect();
      root.style.removeProperty("--site-header-height");
    };
  }, []);

  return (
    <header className="site-header" ref={headerRef}>
      <nav className="header-links header-links-left" aria-label="Services navigation">
        <a href="#services">Services</a>
        <a href="#bridal">Bridal</a>
      </nav>
      <a className="header-wordmark" href="#main">Bitana’s</a>
      <nav className="header-links header-links-right" aria-label="Visit navigation">
        <a href="#locations">Locations</a>
        <a href="#questions">FAQs</a>
        <a className="header-action" href="#booking">Book a visit <span aria-hidden="true">↗</span></a>
      </nav>
    </header>
  );
}
