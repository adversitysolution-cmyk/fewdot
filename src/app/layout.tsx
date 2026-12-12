import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-dm-sans", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400", "500"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://fewdot.com"),
  title: {
    default: "Fewdot — From creating for brands to building the tools behind them",
    template: "%s · Fewdot",
  },
  description:
    "Fewdot is a Bengaluru creative production house — 1 lakh+ projects for 100+ brands — building a connected family of thoughtful AI and business products.",
  openGraph: {
    title: "Fewdot. Reimagined.",
    description: "A creative production legacy becoming a connected family of AI and business products.",
    images: ["/fewdot/work/breakbounce.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0f0d2e",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${dmSans.variable} ${mono.variable}`}>
      <body>
        <Providers>
          <Navbar />
          <main id="main">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
