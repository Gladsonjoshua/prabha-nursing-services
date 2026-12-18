import type { Metadata } from "next";
import { Caveat, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/config/siteConfig";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.brand.name} | 24 Hour Home Nursing Care in Chennai`,
  description:
    "Prabha Nursing Services provides reliable, compassionate 24-hour home nursing care, elderly care, bedridden care, post-hospital care, physiotherapy, and clinical procedures in Chrompet, Chennai.",
  keywords: [
    "Prabha Nursing Services",
    "Home Nursing Service Chennai",
    "24 Hour Home Nursing Chrompet",
    "Elderly Care Chennai",
    "Bed Ridden Care",
    "Post Hospital Care at Home",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${caveat.variable}`}>
      <body className="font-sans text-[#0F2942] bg-white antialiased selection:bg-[#18B9B0]/20 selection:text-[#073B78]">
        {children}
      </body>
    </html>
  );
}
