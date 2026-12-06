import Image from "next/image";
import { Booking } from "@/components/Booking";
import { BotanicalArtwork } from "@/components/hero/BotanicalArtwork";
import { FloralMotionControl } from "@/components/hero/FloralMotionControl";
import { OccasionServices } from "@/components/services/OccasionServices";
import { ServiceMenu } from "@/components/services/ServiceMenu";
import { BridalExperience } from "@/components/bridal/BridalExperience";
import { BeautyGuide } from "@/components/faq/BeautyGuide";
import { BRANCHES } from "@/data/branches";

export default function Home() {
  return <main id="main">
    <section className="intro" id="hero">
      <div className="intro-image"><Image src="/images/blossom-salon-hero.webp" alt="Bridal beauty inspiration in a blossom-filled salon" fill preload sizes="(max-width: 899px) and (orientation: landscape) 100vw, (max-width: 899px) 180vh, 100vw" /></div>
      <BotanicalArtwork />
      <div className="intro-copy">
        <span className="intro-label">The art of self-care</span>
        <h1>Beauty, in<br />Full Bloom.</h1>
        <p>Discover bridal makeup, hair and beauty services made for your moments, at Bitana&apos;s in Peshawar and Islamabad.</p>
        <div className="intro-actions">
          <a className="action action-dark" href="#booking">Book an appointment <span aria-hidden="true">↗</span></a>
          <a className="text-link" href="#services">Explore services <span aria-hidden="true">→</span></a>
        </div>
      </div>
      <FloralMotionControl />
    </section>
    <OccasionServices />
    <ServiceMenu />
    <BridalExperience />
    <Booking />
    <section className="locations wrap" id="locations">
      <div className="section-heading"><h2>Find your branch.</h2><p>Visit us in Peshawar or Islamabad. Contact the team before your visit to confirm services and opening hours.</p></div>
      <div className="locations-grid">{Object.values(BRANCHES).map((branch) => <article key={branch.name}><p className="location-area">{branch.shortArea}</p><h3>{branch.name}</h3><p>{branch.address}</p><div className="location-actions"><a href={`tel:${branch.tel}`}>Call {branch.telDisplay}</a><a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`} target="_blank" rel="noopener noreferrer">View on Maps ↗</a></div></article>)}</div>
    </section>
    <BeautyGuide />
  </main>;
}
