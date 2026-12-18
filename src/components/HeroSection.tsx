"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, PhoneCall } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function HeroSection() {
  const { hero } = siteConfig;

  const scrollToSection = (href: string) => {
    const target = document.getElementById(href.replace("#", ""));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#F4FAFF] via-[#E8F6FF] to-[#DDF2FF]"
    >
      {/* Soft decorative ambient blobs */}
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#18B9B0]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-10 right-0 w-[440px] h-[440px] rounded-full bg-[#073B78]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-20 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Content Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="lg:col-span-6 space-y-5 sm:space-y-6"
          >
            <div className="inline-flex items-center gap-2 bg-white/85 backdrop-blur-xs border border-[#DDF2FF] px-3.5 py-1.5 rounded-full shadow-xs">
              <span className="w-2 h-2 rounded-full bg-[#18B9B0] animate-pulse" />
              <span className="text-[11px] sm:text-xs font-extrabold tracking-widest uppercase text-[#073B78]">
                {hero.eyebrow}
              </span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-[52px] font-extrabold text-[#073B78] leading-[1.12] tracking-tight">
              Home Nursing
              <span className="block mt-1">
                Service @{" "}
                <span className="inline-flex items-baseline gap-1.5 bg-[#DC2626] text-white px-3.5 py-1 rounded-2xl shadow-[0_10px_24px_rgba(220,38,38,0.28)] -rotate-1 align-middle">
                  <span className="text-3xl sm:text-4xl lg:text-[44px] font-black leading-none">
                    {hero.badgeText}
                  </span>
                  <span className="text-base sm:text-xl font-extrabold tracking-wide leading-none">
                    {hero.badgeSubtext}
                  </span>
                </span>
              </span>
            </h1>

            <p className="text-base sm:text-lg lg:text-xl font-semibold text-[#17467B] max-w-xl">
              {hero.subtitle}
            </p>

            {/* Highlights */}
            <ul className="space-y-2.5 pt-1">
              {hero.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-[#0F2942] font-semibold text-sm sm:text-base"
                >
                  <CheckCircle2
                    className="w-5 h-5 text-[#18B9B0] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href={hero.primaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(hero.primaryCta.href);
                }}
                className="inline-flex items-center gap-2 bg-[#073B78] hover:bg-[#052A56] text-white font-semibold px-6 py-3.5 rounded-full shadow-[0_10px_25px_rgba(7,59,120,0.25)] hover:shadow-[0_14px_30px_rgba(7,59,120,0.32)] transition-all hover:-translate-y-0.5 text-sm sm:text-base"
              >
                <span>{hero.primaryCta.label}</span>
                <ArrowRight className="w-4 h-4 text-[#18B9B0]" />
              </a>

              <a
                href={hero.secondaryCta.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(hero.secondaryCta.href);
                }}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#F4FAFF] text-[#073B78] border-2 border-[#073B78]/20 hover:border-[#18B9B0] font-semibold px-6 py-3 rounded-full shadow-sm transition-all hover:-translate-y-0.5 text-sm sm:text-base"
              >
                <PhoneCall className="w-4 h-4 text-[#18B9B0]" />
                <span>{hero.secondaryCta.label}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Realistic Photography Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12, ease: "easeOut" }}
            className="lg:col-span-6 relative"
          >
            {/* Handwritten Tagline Callout matching reference */}
            <div className="hidden sm:flex items-center justify-end gap-1.5 mb-3 pr-2">
              <div className="text-right leading-none">
                <p className="font-script text-2xl lg:text-3xl font-bold text-[#073B78] -rotate-2">
                  Your Health...
                </p>
                <p className="font-script text-2xl lg:text-3xl font-bold text-[#18B9B0] -rotate-2 ml-4">
                  Our Priority
                </p>
              </div>
              <svg
                viewBox="0 0 36 32"
                className="w-7 h-7 text-[#073B78] mt-3 shrink-0"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M18 28.5C18 28.5 4.5 19.6 4.5 10.5C4.5 6.4 7.7 3.5 11.6 3.5C14.3 3.5 16.6 5.1 18 7.4C19.4 5.1 21.7 3.5 24.4 3.5C28.3 3.5 31.5 6.4 31.5 10.5C31.5 19.6 18 28.5 18 28.5Z"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Curved Blue & Teal Backdrop Shapes */}
            <div className="relative mx-auto max-w-2xl">
              <div
                className="absolute -inset-3 sm:-inset-4 rounded-[2.5rem] bg-gradient-to-tr from-[#073B78] via-[#18B9B0] to-[#DDF2FF] opacity-25 blur-[2px] rotate-1"
                aria-hidden="true"
              />
              <div
                className="absolute -bottom-4 -left-4 w-28 h-28 rounded-full bg-[#18B9B0]/25 blur-xl"
                aria-hidden="true"
              />

              <div className="relative rounded-[2rem] overflow-hidden border-4 border-white shadow-[0_24px_60px_rgba(7,59,120,0.18)] bg-white">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src={hero.image}
                    alt={hero.imageAlt}
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center"
                  />
                  {/* Subtle edge gradient for polish */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#073B78]/20 via-transparent to-transparent pointer-events-none" />
                </div>

                {/* Floating Care Badge on Photo */}
                <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-auto bg-white/95 backdrop-blur-md rounded-2xl px-4 py-2.5 shadow-lg border border-[#DDF2FF] flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-[#073B78] text-white flex items-center justify-center font-extrabold text-xs shrink-0">
                    24/7
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-[#073B78] leading-tight">
                      Chennai Home Nursing Care
                    </p>
                    <p className="text-[11px] sm:text-xs text-[#17467B]/80">
                      Chrompet &amp; Nearby Areas
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Smooth Curved Wave Separator */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none">
        <svg
          viewBox="0 0 1440 76"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-10 sm:h-14 lg:h-[72px]"
          preserveAspectRatio="none"
        >
          <path
            d="M0 44C280 0 540 0 720 26C920 55 1180 62 1440 18V76H0V44Z"
            fill="#F4FAFF"
          />
        </svg>
      </div>
    </section>
  );
}
