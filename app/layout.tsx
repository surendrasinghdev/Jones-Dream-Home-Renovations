import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { EstimateProvider } from "@/components/Estimate";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import { StickyCta } from "@/components/StickyCta";
import { NAME, PHONE, img } from "@/lib/data";
import "./globals.css";

const archivo = localFont({ src: "./fonts/archivo.woff2", weight: "100 900", variable: "--font-archivo" });
const figtree = localFont({ src: "./fonts/figtree.woff2", weight: "300 900", variable: "--font-figtree" });

export const metadata: Metadata = {
  metadataBase: new URL("https://surendrasinghdev.github.io"),
  title: { default: `${NAME} | Kitchens, baths & decks in Maryville, TN`, template: `%s | ${NAME}` },
  description: `Kitchen, bathroom, deck and full home remodeling in Maryville and Knoxville, TN. Call Greg Jones at ${PHONE}.`,
  // Concept only: remove `robots` if the site ever goes live on a real domain
  robots: { index: false, follow: false },
  openGraph: { title: NAME, description: "Design concept. Kitchens, bathrooms, decks and full remodels around Maryville, TN.", images: img("kitchen-star-tile.webp") },
};
export const viewport: Viewport = { themeColor: "#0e1f38" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${archivo.variable} ${figtree.variable}`}>
      <body>
        <EstimateProvider>
          <a href="#main" className="absolute -left-[999px] z-50 bg-white p-3 focus:left-3 focus:top-3">Skip to content</a>
          <Header />
          <main id="main" className="pt-[112px] sm:pt-[104px] xl:pt-[156px]">{children}</main>
          <Footer />
          <StickyCta />
          <Reveal />
        </EstimateProvider>
      </body>
    </html>
  );
}
