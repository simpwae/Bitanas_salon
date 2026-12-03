"use client";

import { useSite } from "../SiteContext";
import { Wa } from "../Wa";

export function StickyBar() {
  const { branch } = useSite();
  return (
    <nav className="stickybar" aria-label="Quick actions">
      <Wa className="wa" msg="Hi Bitana's! I want to book.">
        <span className="ic">✆</span>WhatsApp
      </Wa>
      <a className="call" href={`tel:${branch.tel}`}>
        <span className="ic">☎</span>Call
      </a>
      <a className="lock" href="#datelock">
        <span className="ic">🔒</span>Lock My Date
      </a>
    </nav>
  );
}
