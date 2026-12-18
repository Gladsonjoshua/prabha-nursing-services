"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function Testimonials() {
  const { heading, subtitle, items } = siteConfig.testimonialsSection;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? items.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === items.length - 1 ? 0 : prev + 1));
  };

  const handleDot = (idx: number) => {
    setDirection(idx >= currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  const activeItem = items[currentIndex];

  return (
    <section
      id="testimonials"
      className="bg-[#F4FAFF] py-14 sm:py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#073B78] via-[#094388] to-[#052A56] text-white p-7 sm:p-10 lg:p-12 shadow-[0_20px_50px_rgba(7,59,120,0.22)]">
          {/* Decorative curved teal accent */}
          <div
            className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#18B9B0]/20 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -left-16 w-64 h-64 rounded-full bg-[#DDF2FF]/10 blur-2xl"
            aria-hidden="true"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Heading Column */}
            <div className="lg:col-span-4 space-y-3">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-[#18B9B0]">
                <Quote className="w-4 h-4" aria-hidden="true" />
                Client Feedback
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                {heading}
              </h2>
              <p className="text-sm text-[#DDF2FF]/85">{subtitle}</p>

              {/* Controls on desktop */}
              <div className="flex items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#18B9B0] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#18B9B0] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <div
                  className="flex items-center gap-2 ml-2"
                  role="tablist"
                  aria-label="Testimonial slides"
                >
                  {items.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleDot(idx)}
                      role="tab"
                      aria-selected={idx === currentIndex}
                      aria-label={`Show testimonial ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all cursor-pointer ${
                        idx === currentIndex
                          ? "w-7 bg-[#18B9B0]"
                          : "w-2.5 bg-white/35 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Slider Card Column */}
            <div className="lg:col-span-8">
              <div className="bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-6 sm:p-8 min-h-[195px] flex flex-col justify-between">
                <AnimatePresence mode="wait" custom={direction}>
                  <motion.div
                    key={activeItem.id}
                    custom={direction}
                    initial={{ opacity: 0, x: direction > 0 ? 24 : -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction > 0 ? -24 : 24 }}
                    transition={{ duration: 0.28, ease: "easeOut" }}
                    className="space-y-4"
                  >
                    {/* Star Rating Visual Placeholder */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div
                        className="flex items-center gap-1"
                        aria-label={`${activeItem.rating} out of 5 stars`}
                      >
                        {Array.from({ length: activeItem.rating }).map(
                          (_, starIdx) => (
                            <Star
                              key={starIdx}
                              className="w-4 h-4 sm:w-5 sm:h-5 text-[#FBBF24] fill-[#FBBF24]"
                              aria-hidden="true"
                            />
                          )
                        )}
                      </div>
                      {activeItem.isPlaceholder && (
                        <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 text-[#DDF2FF] border border-white/15">
                          Sample Testimonial Placeholder
                        </span>
                      )}
                    </div>

                    <blockquote className="text-base sm:text-xl font-medium italic leading-relaxed text-white">
                      &ldquo;{activeItem.quote}&rdquo;
                    </blockquote>

                    <div className="flex items-center gap-3 pt-1">
                      <div className="w-10 h-10 rounded-full bg-[#18B9B0] text-white font-bold flex items-center justify-center text-sm shrink-0">
                        {activeItem.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-white text-sm sm:text-base">
                          — {activeItem.name}
                        </p>
                        <p className="text-xs text-[#DDF2FF]/80">
                          {activeItem.location}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
