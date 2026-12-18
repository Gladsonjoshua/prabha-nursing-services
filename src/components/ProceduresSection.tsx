"use client";

import React from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Heart, Stethoscope } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function ProceduresSection() {
  const { heading, subtitle, procedures } = siteConfig.proceduresSection;

  return (
    <motion.div
      id="procedures"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-br from-[#E4F4FF] via-[#EEF8FF] to-[#DDF2FF] rounded-3xl p-6 sm:p-8 border border-[#CBE8FC] shadow-[0_12px_36px_rgba(7,59,120,0.08)] flex flex-col justify-between overflow-hidden"
    >
      <div>
        {/* Header with Medical Stethoscope Icon */}
        <div className="flex items-center gap-3 mb-2">
          <div className="w-11 h-11 rounded-2xl bg-white text-[#073B78] shadow-xs border border-[#CBE8FC] flex items-center justify-center shrink-0">
            <Stethoscope className="w-6 h-6 text-[#073B78]" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-[28px] font-extrabold text-[#073B78] tracking-tight">
              {heading}
            </h2>
          </div>
        </div>
        <p className="text-sm text-[#17467B]/85 mb-6">{subtitle}</p>

        {/* Two-Column Checklist with Green Check Icons */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5">
          {procedures.map((procedure) => (
            <li
              key={procedure}
              className="flex items-center gap-3 bg-white/80 hover:bg-white transition-colors rounded-xl px-3.5 py-2.5 border border-white shadow-[0_2px_10px_rgba(7,59,120,0.04)]"
            >
              <CheckCircle2
                className="w-5 h-5 text-[#10B981] shrink-0"
                aria-hidden="true"
              />
              <span className="text-sm sm:text-[15px] font-semibold text-[#0F2942]">
                {procedure}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Decorative Medical Heartbeat ECG Animation */}
      <div
        className="mt-7 pt-4 flex items-center justify-between gap-3"
        aria-hidden="true"
      >
        <div className="flex-1 overflow-hidden">
          <svg
            viewBox="0 0 320 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-10"
          >
            <path
              d="M0 28H92L106 14L118 39L132 6L146 42L158 22L170 28H236L248 16L258 34L268 28H320"
              stroke="#073B78"
              strokeOpacity="0.18"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M0 28H92L106 14L118 39L132 6L146 42L158 22L170 28H236L248 16L258 34L268 28H320"
              stroke="#18B9B0"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="animate-ecg"
            />
          </svg>
        </div>

        <div className="w-10 h-10 rounded-full bg-white/90 border border-[#CBE8FC] flex items-center justify-center shadow-xs shrink-0">
          <Heart className="w-5 h-5 text-[#18B9B0] fill-[#18B9B0]/20 animate-heartbeat" />
        </div>
      </div>
    </motion.div>
  );
}
