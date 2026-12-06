import type { Metadata, Viewport } from "next";
import { Archivo, Cormorant_Garamond, Manrope, Noto_Nastaliq_Urdu } from "next/font/google";
import { SiteHeader } from "@/components/layout/SiteHeader";
import "./globals.css";
const archivo = Archivo({ subsets: ["latin"], variable: "--archivo" });
const manrope = Manrope({ subsets: ["latin"], variable: "--manrope" });
const urdu = Noto_Nastaliq_Urdu({ subsets: ["arabic"], variable: "--nastaliq" });
const wordmark = Cormorant_Garamond({ subsets: ["latin"], weight: ["500"], variable: "--wordmark-font" });
export const metadata: Metadata = { title: "Bitana's — Bridal & Salon, Peshawar · Islamabad", description: "Explore bridal and salon services at Bitana's in Peshawar and Islamabad." };
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", colorScheme: "light" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${manrope.variable} ${urdu.variable} ${wordmark.variable}`}>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <div className="shell">
          <SiteHeader />
          {children}
          <footer className="site-footer wrap">
            <a className="wordmark" href="#main">BITANA&apos;S <small>BRIDAL · SALON</small></a>
            <p>Peshawar · Islamabad</p>
            <a href="#booking">Contact a branch ↗</a>
          </footer>
        </div>
      </body>
    </html>
  );
}
