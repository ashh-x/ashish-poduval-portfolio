import type { Metadata } from "next";
import { Space_Grotesk, Inter, IBM_Plex_Mono } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const leagueGothic = localFont({
  src: "../fonts/league-gothic.woff2",
  weight: "400",
  variable: "--font-league-gothic",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ashish S. Poduval — Aspiring Software Product Engineer",
  description:
    "Personal portfolio of Ashish S. Poduval: a journey of learning, building products, and growing in software engineering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${ibmPlexMono.variable} ${leagueGothic.variable}`}
    >
      <body className="min-h-screen bg-[#0B2D6B] text-[#F8F8F8] antialiased">
        {children}
      </body>
    </html>
  );
}
