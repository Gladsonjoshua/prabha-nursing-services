"use client";

import React from "react";
import { motion } from "framer-motion";
import { Clock, Heart, Home, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

const featureIconMap = {
  Heart,
  ShieldCheck,
  Clock,
  Home,
};

export function WhyChooseUs() {
  const { heading, subtitle, features } = siteConfig.whyChooseUs;

  return (
    <section
      id="why-us"
      className="bg-white py-14 sm:py-16 px-4 sm:px-6 lg:px-8 border-t border-[#F4FAFF]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-10"
        >
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#073B78] tracking-tight">
            {heading}
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#3B5978]">
            {subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature, idx) => {
            const Icon =
              featureIconMap[
                feature.iconName as keyof typeof featureIconMap
              ] ?? Heart;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -4 }}
                className="bg-[#F4FAFF] hover:bg-white rounded-2xl p-6 text-center border border-[#DDF2FF] shadow-[0_6px_22px_rgba(7,59,120,0.05)] hover:shadow-[0_14px_32px_rgba(7,59,120,0.1)] transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-[#DDF2FF] to-white border-2 border-white shadow-sm flex items-center justify-center text-[#073B78] mb-4">
                  <Icon className="w-7 h-7 text-[#073B78]" aria-hidden="true" />
                </div>
                <h3 className="text-base sm:text-lg font-extrabold text-[#073B78]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-[#3B5978] leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
