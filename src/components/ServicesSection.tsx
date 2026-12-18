"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Accessibility,
  Activity,
  Ambulance,
  Baby,
  Bandage,
  BedDouble,
  CheckCircle2,
  Droplets,
  HeartPulse,
  Home,
  Hospital,
  Phone,
  Users,
  X,
} from "lucide-react";
import {
  NursingServiceItem,
  siteConfig,
} from "@/config/siteConfig";

const iconMap: Record<
  NursingServiceItem["iconName"],
  React.ComponentType<{ className?: string }>
> = {
  Home,
  Users,
  HeartPulse,
  BedDouble,
  Baby,
  Droplets,
  Hospital,
  Accessibility,
  Bandage,
  Activity,
  Ambulance,
};

interface ServicesSectionProps {
  selectedServiceId: string | null;
  onSelectService: (serviceId: string | null) => void;
}

export function ServicesSection({
  selectedServiceId,
  onSelectService,
}: ServicesSectionProps) {
  const { heading, subtitle, services } = siteConfig.servicesSection;
  const detailRef = useRef<HTMLDivElement>(null);

  const selectedService =
    services.find((s) => s.id === selectedServiceId) ?? null;

  useEffect(() => {
    if (selectedServiceId && detailRef.current) {
      detailRef.current.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    }
  }, [selectedServiceId]);

  const handleCardClick = (serviceId: string) => {
    onSelectService(selectedServiceId === serviceId ? null : serviceId);
  };

  return (
    <section
      id="services"
      className="relative bg-[#F4FAFF] py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading matching reference decorative lines */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 sm:mb-12"
        >
          <div className="flex items-center justify-center gap-4 max-w-2xl mx-auto">
            <span
              className="hidden sm:block h-[2px] flex-1 bg-gradient-to-r from-transparent to-[#073B78]/35"
              aria-hidden="true"
            />
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#073B78] tracking-tight">
              {heading}
            </h2>
            <span
              className="hidden sm:block h-[2px] flex-1 bg-gradient-to-l from-transparent to-[#073B78]/35"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2.5 text-sm sm:text-base lg:text-lg font-medium text-[#17467B]/85">
            {subtitle}
          </p>
        </motion.div>

        {/* 11 Service Cards: 6 on row 1, 5 centered on row 2 on lg screens */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-5 lg:flex lg:flex-wrap lg:justify-center lg:gap-5">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.iconName];
            const isSelected = selectedServiceId === service.id;

            return (
              <motion.button
                key={service.id}
                type="button"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.03 }}
                whileHover={{ y: -5 }}
                onClick={() => handleCardClick(service.id)}
                aria-expanded={isSelected}
                className={`group text-center rounded-2xl bg-white p-4 sm:p-5 border transition-all duration-300 cursor-pointer flex flex-col items-center justify-between lg:w-[calc((100%-5*1.25rem)/6)] ${
                  isSelected
                    ? "border-[#18B9B0] ring-2 ring-[#18B9B0]/30 shadow-[0_14px_34px_rgba(24,185,176,0.18)]"
                    : "border-[#DDF2FF] shadow-[0_6px_22px_rgba(7,59,120,0.06)] hover:shadow-[0_14px_32px_rgba(7,59,120,0.12)] hover:border-[#18B9B0]/60"
                }`}
              >
                <div className="flex flex-col items-center">
                  <div
                    className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-3.5 transition-colors duration-300 ${
                      isSelected
                        ? "bg-[#073B78] text-white"
                        : "bg-[#DDF2FF]/75 text-[#073B78] group-hover:bg-[#073B78] group-hover:text-white"
                    }`}
                  >
                    <IconComponent className="w-7 h-7 sm:w-8 sm:h-8 stroke-[2]" />
                  </div>

                  <h3 className="text-sm sm:text-[15px] font-bold text-[#073B78] leading-snug">
                    {service.title}
                  </h3>

                  <p className="mt-1.5 text-xs text-[#3B5978] leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>
                </div>

                <span className="mt-3 inline-flex items-center text-[11px] font-bold text-[#18B9B0] group-hover:text-[#073B78] transition-colors">
                  {isSelected ? "Hide Details" : "View Care Details"}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Interactive Selected Service Detail Drawer */}
        <div ref={detailRef}>
          <AnimatePresence mode="wait">
            {selectedService && (
              <motion.div
                key={selectedService.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.28 }}
                className="mt-8 bg-white rounded-3xl border border-[#DDF2FF] shadow-[0_18px_45px_rgba(7,59,120,0.1)] overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
                  <div className="md:col-span-5 relative min-h-[220px] sm:min-h-[260px]">
                    <Image
                      src={selectedService.image}
                      alt={selectedService.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 40vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#073B78]/40 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 bg-white/95 text-[#073B78] text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                      Available 24 Hours in Chennai
                    </span>
                  </div>

                  <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-xs font-extrabold uppercase tracking-wider text-[#18B9B0]">
                            Home Nursing Care Service
                          </p>
                          <h3 className="text-xl sm:text-2xl font-extrabold text-[#073B78] mt-1">
                            {selectedService.title}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => onSelectService(null)}
                          className="w-9 h-9 rounded-full bg-[#F4FAFF] hover:bg-[#DDF2FF] text-[#073B78] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                          aria-label="Close service details"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="mt-3 text-sm sm:text-base text-[#274766] leading-relaxed">
                        {selectedService.fullDescription}
                      </p>

                      <ul className="mt-4 space-y-2">
                        {selectedService.careFocus.map((point) => (
                          <li
                            key={point}
                            className="flex items-center gap-2.5 text-sm font-medium text-[#0F2942]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#18B9B0] shrink-0" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#DDF2FF] flex flex-wrap items-center gap-3">
                      <a
                        href={siteConfig.contact.primaryCallHref}
                        className="inline-flex items-center gap-2 bg-[#073B78] hover:bg-[#052A56] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md transition-all"
                      >
                        <Phone className="w-4 h-4 text-[#18B9B0]" />
                        <span>Call 8925420964</span>
                      </a>
                      <a
                        href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          document
                            .getElementById("contact")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="inline-flex items-center gap-2 bg-[#F4FAFF] hover:bg-[#DDF2FF] text-[#073B78] text-sm font-semibold px-5 py-2.5 rounded-full border border-[#DDF2FF] transition-colors"
                      >
                        <span>Request Home Visit</span>
                      </a>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
