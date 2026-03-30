import type { Metadata } from "next";
import { Rajdhani, Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";

const rajdhani = Rajdhani({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-rajdhani",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-code",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  title: "Imgit — Gallery built for gamers",
  description: "Your game. Your moments. One place.",
  openGraph: {
    title: "Imgit — Gallery built for gamers",
    description: "Your game. Your moments. One place.",
    siteName: "Imgit",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className={`${rajdhani.variable} ${inter.variable} ${jetbrainsMono.variable} ${plusJakartaSans.variable} font-body`}
      >
        <a href="#main-content" className="skip-link">Skip to content</a>
        <Navbar />
        <main id="main-content" style={{ paddingTop: "var(--nav-height)" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
