import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Fel-Pro — Intake Manifold Gasket Set (MS 96033)",
  description:
    "Thank you for choosing Fel-Pro. Find installation guides, spec sheets, how-to videos and support for your Intake Manifold Gasket Set.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
