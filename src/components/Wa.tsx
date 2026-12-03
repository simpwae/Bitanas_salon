"use client";

import type { ReactNode } from "react";
import { useSite } from "./SiteContext";
import { waLink } from "@/lib/whatsapp";

/**
 * The source's [data-wa] links: paintWa() pointed every one at the active
 * branch's WhatsApp number with the element's prefilled message.
 */
export function Wa({
  msg,
  className,
  children,
  style,
}: {
  msg: string;
  className?: string;
  children: ReactNode;
  style?: React.CSSProperties;
}) {
  const { branch } = useSite();
  return (
    <a className={className} href={waLink(branch.wa, msg)} target="_blank" rel="noopener" style={style}>
      {children}
    </a>
  );
}
