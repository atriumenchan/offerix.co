import type { Metadata, Viewport } from "next";
import "./globals.css";

const fonts = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesk:opsz,wght@12..96,560;12..96,720&family=IBM+Plex+Mono:wght@400;500&family=Instrument+Sans:wght@400;500;600&display=swap";

export const metadata: Metadata = {
  title: { default: "Offerix", template: "%s · Offerix" },
  description: "Offerix is the offer sheet for performance teams: who may run an offer, what it pays, and what it has earned.",
};

export const viewport: Viewport = { themeColor: "#f6efe6" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href={fonts} rel="stylesheet" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
