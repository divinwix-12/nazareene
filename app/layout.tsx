import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "lenis/dist/lenis.css";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const sans = localFont({
  src: [
    { path: "./fonts/inter-tight-latin-wght-normal.woff2", style: "normal", weight: "100 900" },
    { path: "./fonts/inter-tight-latin-wght-italic.woff2", style: "italic", weight: "100 900" },
  ],
  variable: "--font-sans",
  display: "swap",
});

const serif = localFont({
  src: [
    { path: "./fonts/instrument-serif-latin-400-normal.woff2", style: "normal", weight: "400" },
    { path: "./fonts/instrument-serif-latin-400-italic.woff2", style: "italic", weight: "400" },
  ],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Church of the Nazarene Gatenga · Kigali, Rwanda",
    template: "%s · Church of the Nazarene Gatenga",
  },
  description:
    "A local congregation of the global Church of the Nazarene in Gatenga, Kicukiro, Kigali. A Christian, holiness and missional church family. Sunday service 8:00 – 11:00 AM.",
  openGraph: {
    type: "website",
    images: ["/img/og-image.jpg"],
  },
  icons: { apple: "/img/og-image.jpg" },
};

export const viewport: Viewport = { themeColor: "#343434" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        <noscript>
          <style>{`.curtain{display:none!important}`}</style>
        </noscript>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Providers>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
