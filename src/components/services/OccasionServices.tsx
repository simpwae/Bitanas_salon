"use client";

import Image from "next/image";
import { useState } from "react";

const services = [
  { title: "Bridal makeup", description: "Baraat, Walima, Nikkah and Mehndi looks.", image: "/images/nikkah-bride.jpg", alt: "Bridal makeup inspiration" },
  { title: "Hair", description: "Cut, colour, styling and smoothing treatments.", image: "/images/hair-colour.jpg", alt: "Hair colour and styling inspiration" },
  { title: "Beauty & finishing touches", description: "Party makeup, nails, mehndi and skin services.", image: "/images/nail-art.jpg", alt: "Nail art in progress" },
];

export function OccasionServices() {
  const [selected, setSelected] = useState(0);
  return (
    <section className="services-showcase" id="services" aria-labelledby="services-title">
      <div className="services-showcase__inner">
        <div className="services-showcase__content">
          <div className="services-showcase__heading">
            <h2 id="services-title">Made for your<br />occasion.</h2>
            <p>From bridal preparations to the finishing touches, find a service that fits your plans.</p>
          </div>
          <div className="services-showcase__list" aria-label="Choose a service to preview">
            {services.map((service, index) => (
              <button type="button" className="service-choice" aria-pressed={selected === index} onClick={() => setSelected(index)} key={service.title}>
                <span className="service-choice__number">0{index + 1}</span>
                <span className="service-choice__copy"><strong>{service.title}</strong><small>{service.description}</small></span>
                <span className="service-choice__arrow" aria-hidden="true">↗</span>
              </button>
            ))}
          </div>
          <div className="services-showcase__actions">
            <a className="services-showcase__booking" href="#service-menu">Browse services &amp; prices</a>
            <a className="services-showcase__booking" href="#booking">Ask about a service <span aria-hidden="true">↗</span></a>
          </div>
        </div>
        <div className="services-showcase__visual">
          <div className="services-showcase__photo" aria-live="polite">
            {services.map((service, index) => <Image key={service.image} src={service.image} alt={selected === index ? service.alt : ""} aria-hidden={selected !== index} className={selected === index ? "is-active" : ""} fill sizes="(max-width: 767px) 85vw, 35vw" />)}
          </div>
          <p className="services-showcase__caption">{services[selected].title} <span> / Bitana&apos;s</span></p>
        </div>
      </div>
    </section>
  );
}
