import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteProvider } from "@/components/SiteContext";
import { TopBar } from "@/components/layout/TopBar";
import { Footer } from "@/components/layout/Footer";
import { StickyBar } from "@/components/layout/StickyBar";

/** Title + description taken verbatim from the source <head>. */
export const metadata: Metadata = {
  title: "Bitana's — Bridal & Salon, Peshawar · Islamabad",
  description:
    "Baraat makeup from Rs. 30,000. Real prices, real work, dates locked on WhatsApp. Bitana's salon — Hayatabad, Peshawar and Islamabad.",
  icons: { icon: "data:," },
};

/** Source: <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"> + color-scheme light. */
export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  colorScheme: "light",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Fonts exactly as the source loads them: Archivo 600–900, Manrope 400–800, Noto Nastaliq Urdu 500/700. */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Archivo:wght@600;700;800;900&family=Manrope:wght@400;500;600;700;800&family=Noto+Nastaliq+Urdu:wght@500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SiteProvider>
          <div className="shell">
            <TopBar />
            {children}
            <Footer />
          </div>
          <StickyBar />
        </SiteProvider>
      </body>
    </html>
  );
}
