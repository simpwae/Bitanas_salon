"use client";

import { BRANCHES, type BranchName } from "@/data/branches";
import { useSite } from "../SiteContext";
import { Wa } from "../Wa";

export function TopBar() {
  const { branchName, setBranch } = useSite();
  return (
    <header className="topbar">
      <div className="topbar-in">
        <div className="brand">
          BITANA<em>&apos;S</em>
          <small>Beauty · Bridal · Salon</small>
        </div>
        <nav className="mainnav" aria-label="Main">
          <a href="#prices">
            Services<span className="chev">▾</span>
          </a>
          <a href="#artists">Stylists</a>
          <a href="#prices">Pricing</a>
          <a href="#branches">Contacts</a>
        </nav>
        <div className="sp"></div>
        <span className="rate-chip">
          <span className="star">★</span> 4.8 on Google · Peshawar
        </span>
        <div className="branch-toggle" role="group" aria-label="Choose your branch">
          {(Object.keys(BRANCHES) as BranchName[]).map((b) => (
            <button key={b} type="button" aria-pressed={branchName === b} onClick={() => setBranch(b)}>
              {b}
            </button>
          ))}
        </div>
        <a className="get-started" href="#datelock">
          Get Started
        </a>
        <Wa className="top-wa" msg="Hi Bitana's! I want to ask about a booking.">
          WhatsApp us
        </Wa>
      </div>
    </header>
  );
}
