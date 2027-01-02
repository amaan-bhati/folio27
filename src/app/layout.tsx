import type { Metadata } from "next";
import { Bodoni_Moda, Inter, La_Belle_Aurore, Mrs_Saint_Delafield, Newsreader } from "next/font/google";
import { SmoothScroll } from "@/components/smooth-scroll";
import "./globals.css";

const newsreader = Newsreader({
  variable: "--font-newsreader",
  subsets: ["latin"],
  axes: ["opsz"],
  style: ["normal", "italic"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  axes: ["opsz"],
});

const hand = La_Belle_Aurore({
  variable: "--font-la-belle",
  subsets: ["latin"],
  weight: "400",
});

const signature = Mrs_Saint_Delafield({
  variable: "--font-saint",
  subsets: ["latin"],
  weight: "400",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Amaan Bhati",
  description:
    "Builder at heart. Turning ideas into impactful products, collaborating with incredible people and contributing to communities.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${newsreader.variable} ${inter.variable} ${bodoni.variable} ${hand.variable} ${signature.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-ink font-sans text-cream selection:bg-parchment selection:text-ink">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
