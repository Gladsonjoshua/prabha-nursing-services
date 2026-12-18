"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import {
  Accessibility,
  Activity,
  ArrowRight,
  Baby,
  Bandage,
  BedDouble,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  HeartHandshake,
  HeartPulse,
  Home,
  Hospital,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  getWhatsAppHref,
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
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const whatsappHref = getWhatsAppHref();

  const selectedIndex = services.findIndex((s) => s.id === selectedServiceId);
  const selectedService = selectedIndex >= 0 ? services[selectedIndex] : null;

  // Close modal with Escape key and lock background scroll while open
  useEffect(() => {
    if (!selectedService) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onSelectService(null);
      } else if (event.key === "ArrowRight") {
        const nextIdx = (selectedIndex + 1) % services.length;
        onSelectService(services[nextIdx].id);
      } else if (event.key === "ArrowLeft") {
        const prevIdx =
          (selectedIndex - 1 + services.length) % services.length;
        onSelectService(services[prevIdx].id);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedService, selectedIndex, services, onSelectService]);

  const markImageFailed = (serviceId: string) => {
    setFailedImages((prev) => ({ ...prev, [serviceId]: true }));
  };

  const handleStepService = (delta: number) => {
    if (selectedIndex < 0) return;
    const nextIndex = (selectedIndex + delta + services.length) % services.length;
    onSelectService(services[nextIndex].id);
  };

  return (
    <section
      id="services"
      className="relative bg-[#F4FAFF] py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-11 sm:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 bg-white border border-[#DDF2FF] text-[#149A93] text-xs font-extrabold uppercase tracking-widest px-3.5 py-1.5 rounded-full shadow-xs mb-3">
            <Sparkles className="w-3.5 h-3.5" aria-hidden="true" />
            <span>24 Hour Home Healthcare</span>
          </span>

          <div className="flex items-center justify-center gap-4">
            <span
              className="hidden sm:block h-[2px] flex-1 bg-[#073B78]/20"
              aria-hidden="true"
            />
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#073B78] tracking-tight">
              {heading}
            </h2>
            <span
              className="hidden sm:block h-[2px] flex-1 bg-[#073B78]/20"
              aria-hidden="true"
            />
          </div>

          <p className="mt-2.5 text-base sm:text-lg font-semibold text-[#17467B]">
            {subtitle}
          </p>
          <p className="mt-1.5 text-xs sm:text-sm text-[#4A6887]">
            Click any service card below to explore full care details and
            patient benefits.
          </p>
        </motion.div>

        {/* Responsive 10-Service Card Grid (4+4+2 centered on desktop, 2-3 on tablet, 1-2 on mobile) */}
        <div className="grid grid-cols-1 min-[440px]:grid-cols-2 md:grid-cols-3 lg:flex lg:flex-wrap lg:justify-center gap-4 sm:gap-5 lg:gap-6">
          {services.map((service, index) => {
            const IconComponent = iconMap[service.iconName];
            const isSelected = selectedServiceId === service.id;
            const imgFailed = failedImages[service.id];

            return (
              <motion.button
                key={service.id}
                type="button"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.38, delay: index * 0.035 }}
                whileHover={{ y: -6 }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectService(service.id)}
                aria-haspopup="dialog"
                aria-expanded={isSelected}
                className={`group text-left rounded-2xl bg-white border overflow-hidden transition-all duration-300 cursor-pointer flex flex-col justify-between lg:w-[calc((100%-3*1.5rem)/4)] ${
                  isSelected
                    ? "border-[#18B9B0] ring-2 ring-[#18B9B0]/30 shadow-[0_16px_38px_rgba(24,185,176,0.18)]"
                    : "border-[#DDF2FF] shadow-[0_6px_24px_rgba(7,59,120,0.06)] hover:shadow-[0_16px_36px_rgba(7,59,120,0.13)] hover:border-[#18B9B0]/70"
                }`}
              >
                <div>
                  {/* Card Visual Preview Header */}
                  <div className="relative h-36 sm:h-40 w-full bg-[#DDF2FF] overflow-hidden">
                    {!imgFailed ? (
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        onError={() => markImageFailed(service.id)}
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-[#DDF2FF] text-[#073B78]">
                        <IconComponent className="w-12 h-12 opacity-60" />
                      </div>
                    )}
                    <div className="absolute inset-0 bg-[#073B78]/10 group-hover:bg-transparent transition-colors duration-300" />
                  </div>

                  {/* Card Body with Overlapping Medical Icon Badge */}
                  <div className="relative px-4 sm:px-5 pt-7 pb-3">
                    <div
                      className={`absolute -top-6 left-4 sm:left-5 w-12 h-12 rounded-2xl border-2 border-white shadow-md flex items-center justify-center transition-colors duration-300 ${
                        isSelected
                          ? "bg-[#18B9B0] text-white"
                          : "bg-[#073B78] text-white group-hover:bg-[#18B9B0]"
                      }`}
                    >
                      <IconComponent className="w-6 h-6" aria-hidden="true" />
                    </div>

                    <h3 className="text-base sm:text-[17px] font-extrabold text-[#073B78] group-hover:text-[#149A93] transition-colors leading-snug">
                      {service.title}
                    </h3>

                    <p className="mt-1.5 text-xs sm:text-[13px] text-[#3B5978] leading-relaxed line-clamp-2">
                      {service.shortDescription}
                    </p>
                  </div>
                </div>

                {/* Card Footer Link */}
                <div className="px-4 sm:px-5 pb-4 pt-2 flex items-center justify-between border-t border-[#F4FAFF]">
                  <span className="text-xs font-bold text-[#149A93] group-hover:text-[#073B78] transition-colors">
                    View Service Details
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#18B9B0] transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Interactive Service Details Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            key="service-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => onSelectService(null)}
            className="fixed inset-0 z-50 bg-[#052A56]/65 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto"
          >
            <motion.div
              key={selectedService.id}
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              initial={{ opacity: 0, scale: 0.95, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-white rounded-3xl border border-[#DDF2FF] shadow-[0_28px_70px_rgba(5,42,86,0.35)] overflow-hidden my-auto max-h-[92vh] flex flex-col"
            >
              {/* Floating Top-Right Close Button */}
              <button
                type="button"
                onClick={() => onSelectService(null)}
                aria-label="Close service details"
                className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-white/95 hover:bg-[#073B78] text-[#073B78] hover:text-white border border-[#DDF2FF] shadow-md flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 overflow-y-auto">
                {/* Large Realistic Photo Column */}
                <div className="lg:col-span-5 relative min-h-[220px] sm:min-h-[280px] lg:min-h-[460px] bg-[#DDF2FF]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedService.image + selectedService.id}
                      initial={{ opacity: 0.3 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0.3 }}
                      transition={{ duration: 0.25 }}
                      className="absolute inset-0"
                    >
                      {!failedImages[selectedService.id] ? (
                        <Image
                          src={selectedService.image}
                          alt={selectedService.imageAlt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 42vw"
                          onError={() => markImageFailed(selectedService.id)}
                          className="object-cover object-center"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-[#DDF2FF] text-[#073B78] p-6 text-center">
                          {React.createElement(
                            iconMap[selectedService.iconName],
                            { className: "w-14 h-14 text-[#073B78]" }
                          )}
                          <p className="text-sm font-bold">
                            {selectedService.title}
                          </p>
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#052A56]/80 via-[#052A56]/35 to-transparent">
                    <span className="inline-flex items-center gap-1.5 bg-white/95 text-[#073B78] text-xs font-bold px-3 py-1.5 rounded-full shadow-xs">
                      <span className="w-2 h-2 rounded-full bg-[#18B9B0]" />
                      <span>Available 24 Hours in Chennai</span>
                    </span>
                  </div>
                </div>

                {/* Rich Detail Column */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    {/* Service Heading */}
                    <div className="flex items-start gap-3.5 pr-10">
                      <div className="w-12 h-12 rounded-2xl bg-[#DDF2FF] text-[#073B78] flex items-center justify-center shrink-0">
                        {React.createElement(
                          iconMap[selectedService.iconName],
                          { className: "w-6 h-6" }
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-extrabold uppercase tracking-wider text-[#149A93]">
                          Home Nursing Service
                        </p>
                        <h3
                          id="service-modal-title"
                          className="text-xl sm:text-2xl font-extrabold text-[#073B78] leading-tight mt-0.5"
                        >
                          {selectedService.title}
                        </h3>
                      </div>
                    </div>

                    {/* Informative Description */}
                    <p className="text-sm sm:text-[15px] text-[#274766] leading-relaxed">
                      {selectedService.fullDescription}
                    </p>

                    {/* What the Service Includes */}
                    <div>
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#073B78] mb-2.5">
                        What This Service Includes
                      </h4>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {selectedService.whatItIncludes.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-[13px] font-medium text-[#0F2942] bg-[#F4FAFF] rounded-xl p-2.5 border border-[#DDF2FF]"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#18B9B0] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Benefits for Patients & Families */}
                    <div className="rounded-2xl bg-[#F4FAFF] border border-[#DDF2FF] p-4">
                      <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#073B78] flex items-center gap-1.5 mb-2">
                        <HeartHandshake className="w-4 h-4 text-[#18B9B0]" />
                        <span>Benefits for Patients &amp; Families</span>
                      </h4>
                      <ul className="space-y-1.5">
                        {selectedService.benefits.map((benefit) => (
                          <li
                            key={benefit}
                            className="flex items-start gap-2 text-xs sm:text-[13px] text-[#274766]"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-[#18B9B0] mt-1.5 shrink-0" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Modal Action & Navigation Bar */}
                  <div className="pt-4 border-t border-[#DDF2FF] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <motion.a
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.98 }}
                        href={siteConfig.contact.primaryCallHref}
                        className="inline-flex items-center gap-2 bg-[#073B78] hover:bg-[#052A56] text-white text-sm font-semibold px-5 py-2.5 rounded-full shadow-md transition-colors"
                      >
                        <Phone className="w-4 h-4 text-[#18B9B0]" />
                        <span>
                          Call Now ({siteConfig.contact.phones[0].display})
                        </span>
                      </motion.a>

                      {whatsappHref && (
                        <motion.a
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.98 }}
                          href={whatsappHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 bg-[#18B9B0] hover:bg-[#149A93] text-white text-sm font-semibold px-4 py-2.5 rounded-full shadow-sm transition-colors"
                        >
                          <MessageCircle className="w-4 h-4" />
                          <span>WhatsApp</span>
                        </motion.a>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectService(null)}
                        className="inline-flex items-center gap-1.5 bg-white hover:bg-[#F4FAFF] text-[#073B78] border border-[#DDF2FF] text-sm font-semibold px-4 py-2.5 rounded-full transition-colors cursor-pointer"
                      >
                        <span>Close</span>
                      </button>
                    </div>

                    {/* Browse Prev / Next Service */}
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => handleStepService(-1)}
                        aria-label="Previous service"
                        className="w-9 h-9 rounded-full bg-[#F4FAFF] hover:bg-[#DDF2FF] text-[#073B78] border border-[#DDF2FF] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <span className="text-xs font-bold text-[#4A6887] px-1">
                        {selectedIndex + 1} / {services.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleStepService(1)}
                        aria-label="Next service"
                        className="w-9 h-9 rounded-full bg-[#F4FAFF] hover:bg-[#DDF2FF] text-[#073B78] border border-[#DDF2FF] flex items-center justify-center transition-colors cursor-pointer"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
