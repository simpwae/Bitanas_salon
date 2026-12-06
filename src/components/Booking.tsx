"use client";

import { useEffect, useRef, useState, type SVGProps } from "react";
import { BRANCHES, type BranchName } from "@/data/branches";
import { waLink } from "@/lib/whatsapp";

type Step = 1 | 2 | 3;
type Treatment = { id: string; name: string; services: { id: string; name: string }[] };

const TREATMENTS: Treatment[] = [
  { id: "hair", name: "Hair", services: [{ id: "cut", name: "Haircut + blow dry" }, { id: "colour", name: "Full head colour" }, { id: "keratin", name: "Keratin treatment" }, { id: "botox", name: "Hair Botox" }] },
  { id: "skin", name: "Skin & facial", services: [{ id: "hydra", name: "Hydra Facial" }] },
  { id: "makeup", name: "Makeup", services: [{ id: "party", name: "Party makeup" }, { id: "nikkah", name: "Nikkah makeup" }] },
  { id: "nails", name: "Nails & mehndi", services: [{ id: "nail-art", name: "Nail art" }, { id: "mehndi", name: "Mehndi design" }] },
  { id: "bridal", name: "Bridal", services: [{ id: "baraat", name: "Baraat makeup" }, { id: "walima", name: "Walima makeup" }, { id: "baraat-services", name: "Baraat makeup + services" }] },
];

function PinIcon(props: SVGProps<SVGSVGElement>) { return <svg viewBox="0 0 32 40" fill="none" aria-hidden="true" {...props}><path d="M27 15.5c0 8.8-11 19.5-11 19.5S5 24.3 5 15.5a11 11 0 1 1 22 0Z" /><circle cx="16" cy="15" r="3.5" /></svg>; }
function CheckIcon(props: SVGProps<SVGSVGElement>) { return <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" {...props}><path d="m3.2 8.25 3 3 6.6-6.7" /></svg>; }
function ArrowIcon(props: SVGProps<SVGSVGElement>) { return <svg viewBox="0 0 20 20" fill="none" aria-hidden="true" {...props}><path d="M4 10h11M11 5l5 5-5 5" /></svg>; }
function WhatsappIcon(props: SVGProps<SVGSVGElement>) { return <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}><path d="M19.8 4.2A10.4 10.4 0 0 0 3.4 16.8L2 22l5.3-1.4A10.4 10.4 0 1 0 19.8 4.2Z" /><path d="M8.2 6.8c-.3-.7-.7-.7-1-.7H6.4c-.3 0-.8.1-1.1.5-.4.4-1.5 1.5-1.5 3.8s1.6 4.4 1.8 4.7c.2.3 3.1 4.7 7.5 6.6 3.7 1.6 4.4 1.3 5.2 1.2.8-.1 2.7-1.1 3.1-2.2.4-1.1.4-2 .3-2.2-.1-.2-.4-.3-.9-.5s-2.7-1.3-3.1-1.4c-.4-.2-.7-.2-1 .2-.3.4-1.2 1.4-1.5 1.7-.3.3-.5.3-1 .1-.5-.2-2.1-.8-4-2.5-1.5-1.3-2.5-3-2.8-3.5-.3-.5 0-.7.2-.9l.7-.8c.2-.3.3-.5.5-.8.1-.3.1-.6 0-.8l-1.4-3.3Z" /></svg>; }
function TreatmentIcon({ kind }: { kind: string }) {
  const common = { viewBox: "0 0 64 64", fill: "none", "aria-hidden": true } as const;
  if (kind === "hair") return <svg {...common}><path d="M17 45c3-18 3-31 18-31 11 0 14 8 11 18-2 8-12 6-12 16 0 5 4 7 9 8M18 51c7 2 18 1 27-6" /><path d="M42 18c-3 5-2 9 2 11" /></svg>;
  if (kind === "skin") return <svg {...common}><path d="M42 14c-12 0-20 9-20 21 0 10 5 15 11 17 2 7 7 10 12 11M42 14c6 5 7 11 5 17M20 35c4 1 7-1 9-4M36 39c3 1 5 1 8-1" /><path d="M17 19c4-5 9-7 14-7" /></svg>;
  if (kind === "makeup") return <svg {...common}><path d="m18 48 22-22M37 19l8 8M14 52l7-2-5-5-2 7ZM43 17l4-4 4 4-4 4-4-4Z" /><path d="M27 39c3 3 7 3 10 1" /></svg>;
  if (kind === "nails") return <svg {...common}><path d="M18 46c0-11 3-24 7-24 3 0 2 9 3 11l2-18c0-4 5-4 5 0v17l2-12c1-3 5-2 5 1l-2 14c3-5 6-4 7-2 2 3-3 11-6 15-5 7-10 9-23 8Z" /><path d="M21 52c6 2 13 1 18-2" /></svg>;
  return <svg {...common}><path d="M18 48c7-10 13-11 18-25 4-10 10-12 13-12M30 40c-1-8 3-14 10-17M38 31c5 2 9 5 11 10M20 51c8 1 17-1 26-8" /><path d="M48 11c0 5 4 8 8 9" /></svg>;
}
function Botanical({ className }: { className: string }) { return <svg className={className} viewBox="0 0 180 260" fill="none" aria-hidden="true"><path d="M91 259C82 187 105 142 82 80 71 50 49 30 20 8M93 183c27-18 43-47 42-85M81 128C52 121 31 104 16 79" /><path d="M20 8c22 1 39 11 45 30-21 5-39-6-45-30ZM124 99c19-10 35-9 46 2-10 16-29 18-46-2ZM16 79c18-4 32 3 39 18-16 8-33 1-39-18Z" /><path d="M82 80c8-17 21-25 38-26 1 17-11 29-38 26Z" /></svg>; }

export function Booking() {
  const [step, setStep] = useState<Step>(1);
  const [branch, setBranch] = useState<BranchName>("Peshawar");
  const [treatmentId, setTreatmentId] = useState("");
  const [serviceId, setServiceId] = useState("");
  const [date, setDate] = useState("");
  const [minDate, setMinDate] = useState("");
  const [entered, setEntered] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const panelHeadingRef = useRef<HTMLHeadingElement>(null);
  const previousStep = useRef<Step>(1);
  const selectedTreatment = TREATMENTS.find((item) => item.id === treatmentId);
  const selectedService = selectedTreatment?.services.find((item) => item.id === serviceId);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setEntered(true); observer.disconnect(); } }, { threshold: 0.18 });
    observer.observe(section); return () => observer.disconnect();
  }, []);
  useEffect(() => { if (previousStep.current !== step) { panelHeadingRef.current?.focus(); previousStep.current = step; } }, [step]);
  const goToStep = (next: Step) => {
    if (next === 3) {
      const today = new Date();
      setMinDate(`${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`);
    }
    setStep(next);
  };
  const chooseTreatment = (id: string) => { setTreatmentId(id); setServiceId(""); };
  const dateFormat = (style: "long" | "short") => new Intl.DateTimeFormat("en-PK", { day: "numeric", month: style, year: "numeric" }).format(new Date(`${date}T12:00:00`));
  const message = ["Hello! I would like to enquire about an appointment.", "", `Branch: ${branch}`, ...(selectedService ? [`Service: ${selectedService.name}`] : []), ...(date ? [`Preferred date: ${dateFormat("long")}`] : []), "", "Please confirm availability. Thank you."].join("\n");

  return <section ref={sectionRef} className="booking-section" id="booking" data-entered={entered || undefined}>
    <Botanical className="booking-botanical booking-botanical--left" /><Botanical className="booking-botanical booking-botanical--right" />
    <div className="wrap booking-journey">
      <header className="booking-intro"><p className="booking-eyebrow">Your appointment</p><h2>A moment just for you.</h2><p>Tell us a little about your next visit.</p></header>
      <ol className="booking-progress" aria-label="Appointment progress">{(["Location", "Treatment", "Your visit"] as const).map((label, index) => {
        const itemStep = (index + 1) as Step; const complete = itemStep < step; const current = itemStep === step;
        return <li key={label} className={complete ? "is-complete" : current ? "is-current" : ""}><button type="button" onClick={() => itemStep <= step && goToStep(itemStep)} disabled={itemStep > step} aria-current={current ? "step" : undefined}><span className="booking-progress__mark">{complete ? <CheckIcon /> : itemStep}</span><span>{label}</span></button></li>;
      })}</ol>
      <div className={`booking-panel booking-panel--step-${step}`}><p className="sr-only" aria-live="polite">Step {step} of 3: {step === 1 ? "Location" : step === 2 ? "Treatment" : "Your visit"}</p>
        {step === 1 && <div className="booking-step"><div className="booking-step__heading"><h3 ref={panelHeadingRef} tabIndex={-1}>Where would you like to visit us?</h3><p>Choose your preferred salon location.</p></div><div className="branch-options" role="radiogroup" aria-label="Salon location">{(Object.keys(BRANCHES) as BranchName[]).map((name) => <button key={name} type="button" className={`branch-option${branch === name ? " is-selected" : ""}`} role="radio" aria-checked={branch === name} onClick={() => setBranch(name)}><PinIcon /><span><strong>{name}</strong><small>{BRANCHES[name].shortArea}</small></span><i><CheckIcon /></i></button>)}</div><div className="booking-actions booking-actions--end"><button className="booking-button" type="button" onClick={() => goToStep(2)}>Continue <ArrowIcon /></button></div></div>}
        {step === 2 && <div className="booking-step"><div className="booking-step__heading"><h3 ref={panelHeadingRef} tabIndex={-1}>What are you interested in?</h3><p>Choose a treatment that suits your needs.</p></div><div className="treatment-options" role="radiogroup" aria-label="Treatment category">{TREATMENTS.map((item) => <button key={item.id} type="button" className={`treatment-option${treatmentId === item.id ? " is-selected" : ""}`} role="radio" aria-checked={treatmentId === item.id} onClick={() => chooseTreatment(item.id)}><TreatmentIcon kind={item.id} /><span>{item.name}</span><i><CheckIcon /></i></button>)}</div>{selectedTreatment && <div className="service-selector"><label htmlFor="appointment-service">Choose a service <span>(optional)</span></label><select id="appointment-service" value={serviceId} onChange={(event) => setServiceId(event.target.value)}><option value="">Choose a service</option>{selectedTreatment.services.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select></div>}<div className="booking-actions"><button className="booking-back" type="button" onClick={() => goToStep(1)}>Back</button><span /><button className="booking-skip" type="button" onClick={() => goToStep(3)}>Skip treatment selection</button><button className="booking-button" type="button" onClick={() => goToStep(3)}>Continue <ArrowIcon /></button></div></div>}
        {step === 3 && <div className="booking-step"><div className="booking-step__heading"><h3 ref={panelHeadingRef} tabIndex={-1}>When would you like to visit?</h3><p>Choose a preferred date, and our team will confirm availability.</p></div><div className="visit-layout"><div className="date-selector"><label htmlFor="appointment-date">Preferred date <span>(optional)</span></label><input id="appointment-date" type="date" min={minDate} value={date} onChange={(event) => setDate(event.target.value)} /><p>Your preferred date is a request, not a confirmed appointment.</p></div><aside className="appointment-summary" aria-label="Appointment summary"><h4>Your visit</h4><dl><div><dt>Branch</dt><dd>{branch}</dd></div>{selectedService && <div><dt>Treatment</dt><dd>{selectedService.name}</dd></div>}{date && <div><dt>Preferred date</dt><dd>{dateFormat("short")}</dd></div>}</dl><button type="button" onClick={() => goToStep(1)}>Edit choices</button></aside></div><div className="booking-actions booking-actions--final"><button className="booking-back" type="button" onClick={() => goToStep(2)}>Back</button><a className="booking-button" href={waLink(BRANCHES[branch].wa, message)} target="_blank" rel="noopener noreferrer"><WhatsappIcon /> Continue on WhatsApp <ArrowIcon /></a></div><p className="booking-notice">Our team will confirm your appointment details and availability on WhatsApp. Sending a message does not confirm a booking.</p></div>}
      </div>
    </div>
  </section>;
}
