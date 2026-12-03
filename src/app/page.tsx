import { Hero } from "@/components/hero/Hero";
import { Looks } from "@/components/looks/Looks";
import { DateLock } from "@/components/datelock/DateLock";
import { Prices } from "@/components/prices/Prices";
import { Ladder } from "@/components/ladder/Ladder";
import { Build } from "@/components/build/Build";
import { Bundle } from "@/components/bundle/Bundle";
import { Results } from "@/components/results/Results";
import { Morning } from "@/components/morning/Morning";
import { Artists } from "@/components/artists/Artists";
import { Proof } from "@/components/proof/Proof";
import { Faq } from "@/components/faq/Faq";
import { Branches } from "@/components/branches/Branches";
import { FinalBooking } from "@/components/final-booking/FinalBooking";

/** Section order matches the source document exactly. */
export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Looks />
        <div className="wrap">
          <div className="jali" aria-hidden="true"></div>
        </div>
        <DateLock />
        <Prices />
        <Ladder />
        <Build />
        <Bundle />
        <Results />
        <Morning />
        <Artists />
        <Proof />
        <Faq />
        <Branches />
        <FinalBooking />
      </main>
    </>
  );
}
