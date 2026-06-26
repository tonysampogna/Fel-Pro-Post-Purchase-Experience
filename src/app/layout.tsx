import type { Metadata } from "next";
import {
  Anton,
  Open_Sans,
  Changa,
  Oswald,
  Jost,
  Montserrat,
  Inter,
  Roboto,
} from "next/font/google";
import "./globals.css";

// Per-brand fonts (self-hosted via next/font), each bound to a CSS variable.
// globals.css maps the active brand to --font-display-active / --font-body-active.
//   Fel-Pro → Anton / Open Sans     MOOG → Bebas Neue / Inter
//   Wagner  → Montserrat / Roboto   Walker → Oswald / Roboto
//   Monroe  → Jost / Roboto
// Anton & Bebas Neue are single-weight (400). The rest are variable fonts —
// loaded without `weight` so every weight (medium/semibold/bold/etc.) resolves
// natively instead of being faux-synthesized by the browser.
const anton = Anton({ variable: "--font-anton", subsets: ["latin"], weight: "400", display: "swap" });
const changa = Changa({ variable: "--font-changa", subsets: ["latin"], display: "swap" });
const openSans = Open_Sans({ variable: "--font-open-sans", subsets: ["latin"], display: "swap" });
const oswald = Oswald({ variable: "--font-oswald", subsets: ["latin"], display: "swap" });
const jost = Jost({ variable: "--font-jost", subsets: ["latin"], display: "swap" });
const montserrat = Montserrat({ variable: "--font-montserrat", subsets: ["latin"], display: "swap" });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });
const roboto = Roboto({ variable: "--font-roboto", subsets: ["latin"], display: "swap" });

const fontVars = [anton, openSans, changa, oswald, jost, montserrat, inter, roboto]
  .map((f) => f.variable)
  .join(" ");

export const metadata: Metadata = {
  title: "Fel-Pro — Intake Manifold Gasket Set (MS 96033)",
  description:
    "Thank you for choosing Fel-Pro. Find installation guides, spec sheets, how-to videos and support for your Intake Manifold Gasket Set.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={fontVars}>
      <body>{children}</body>
    </html>
  );
}
