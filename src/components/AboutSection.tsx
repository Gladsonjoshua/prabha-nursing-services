"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function AboutSection() {
  const { heading, paragraphs, highlights, image, imageAlt } =
    siteConfig.aboutSection;
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: 0.08 }}
      className="relative bg-gradient-to-br from-[#F4FAFF] via-[#DDF2FF]/70 to-[#18B9B0]/15 rounded-3xl p-6 sm:p-8 border border-[#CBE8FC] shadow-[0_12px_36px_rgba(7,59,120,0.08)] flex flex-col justify-between overflow-hidden"
    >
      <div>
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-2xl bg-white text-[#18B9B0] shadow-xs border border-[#CBE8FC] flex items-center justify-center shrink-0">
            <HeartHandshake className="w-6 h-6" aria-hidden="true" />
          </div>
          <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#073B78] tracking-tight">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          <div className="sm:col-span-7 space-y-3">
            {paragraphs.map((text, idx) => (
              <p
                key={idx}
                className="text-sm sm:text-[15px] text-[#173A5E] leading-relaxed"
              >
                {text}
              </p>
            ))}
          </div>

          <div className="sm:col-span-5">
            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden border-2 border-white shadow-md">
              <Image
                src={image}
                alt={imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 240px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="mt-5 bg-white/90 rounded-2xl p-4 border border-[#CBE8FC] space-y-2.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#18B9B0]">
                  Our Home-Care Commitment
                </p>
                <ul className="space-y-2">
                  {highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-sm font-medium text-[#0F2942]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#18B9B0] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="pt-1">
                  <a
                    href={siteConfig.contact.primaryCallHref}
                    className="inline-flex items-center gap-2 text-xs font-bold text-[#073B78] hover:text-[#18B9B0] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Speak with our care coordinator: 8925420964</span>
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="mt-6 pt-2 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          className="inline-flex items-center gap-2 bg-[#073B78] hover:bg-[#052A56] text-white text-sm font-semibold px-6 py-3 rounded-full shadow-[0_8px_20px_rgba(7,59,120,0.2)] transition-all hover:-translate-y-0.5 cursor-pointer"
        >
          <span>{expanded ? "Show Less" : "Learn More"}</span>
          <ArrowRight
            className={`w-4 h-4 text-[#18B9B0] transition-transform duration-200 ${
              expanded ? "rotate-90" : ""
            }`}
          />
        </button>

        <a
          href="#contact"
          onClick={(e) => {
            e.preventDefault();
            document
              .getElementById("contact")
              ?.scrollIntoView({ behavior: "smooth" });
          }}
          className="inline-flex items-center text-sm font-semibold text-[#073B78] hover:text-[#18B9B0] px-3 py-2 transition-colors"
        >
          Contact Our Team →
        </a>
      </div>
    </motion.div>
  );
}
