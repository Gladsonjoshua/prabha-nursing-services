"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, Phone, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onSelectService?: (serviceId: string) => void;
}

export function Navbar({ onSelectService }: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = siteConfig.navigation.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.3, 0.6],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavClick = (href: string, id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    const target = document.getElementById(href.replace("#", ""));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleServicePick = (serviceId: string) => {
    setServicesDropdownOpen(false);
    setMobileMenuOpen(false);
    const servicesEl = document.getElementById("services");
    if (servicesEl) {
      servicesEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    onSelectService?.(serviceId);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_8px_30px_rgba(7,59,120,0.09)] border-b border-[#DDF2FF]"
          : "bg-white/95 backdrop-blur-sm border-b border-[#DDF2FF]/70"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-[74px] sm:h-20 gap-4">
          {/* Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#home", "home");
            }}
            className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#18B9B0] rounded-xl"
            aria-label={`${siteConfig.brand.name} Home`}
          >
            <BrandLogo />
          </a>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1.5"
            aria-label="Primary Navigation"
          >
            {siteConfig.navigation.map((item) => {
              const isActive = activeSection === item.id;

              if (item.id === "services") {
                return (
                  <div
                    key={item.id}
                    ref={dropdownRef}
                    className="relative"
                    onMouseEnter={() => setServicesDropdownOpen(true)}
                    onMouseLeave={() => setServicesDropdownOpen(false)}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setServicesDropdownOpen((prev) => !prev);
                        handleNavClick(item.href, item.id);
                      }}
                      aria-expanded={servicesDropdownOpen}
                      className={`relative px-4 py-2 rounded-full text-sm font-semibold inline-flex items-center gap-1 transition-colors cursor-pointer ${
                        isActive
                          ? "text-white"
                          : "text-[#073B78] hover:text-[#18B9B0] hover:bg-[#F4FAFF]"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="activeNavPill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 bg-[#073B78] rounded-full -z-10 shadow-sm"
                        />
                      )}
                      <span>{item.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          servicesDropdownOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {servicesDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.16 }}
                          className="absolute left-0 top-full pt-2 w-72 z-50"
                        >
                          <div className="bg-white rounded-2xl shadow-xl border border-[#DDF2FF] p-2 max-h-[70vh] overflow-y-auto">
                            <p className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#18B9B0]">
                              11 Home Care Services
                            </p>
                            {siteConfig.servicesSection.services.map(
                              (service) => (
                                <button
                                  key={service.id}
                                  type="button"
                                  onClick={() => handleServicePick(service.id)}
                                  className="w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-[#073B78] hover:bg-[#F4FAFF] hover:text-[#18B9B0] transition-colors flex items-center justify-between cursor-pointer"
                                >
                                  <span>{service.title}</span>
                                </button>
                              )
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(item.href, item.id);
                  }}
                  className={`relative px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
                    isActive
                      ? "text-white"
                      : "text-[#073B78] hover:text-[#18B9B0] hover:bg-[#F4FAFF]"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 bg-[#073B78] rounded-full -z-10 shadow-sm"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right Call Now & Mobile Hamburger */}
          <div className="flex items-center gap-2.5">
            <a
              href={siteConfig.contact.primaryCallHref}
              className="hidden sm:inline-flex items-center gap-2 bg-[#073B78] hover:bg-[#052A56] text-white font-semibold text-sm px-5 py-2.5 rounded-full shadow-[0_6px_18px_rgba(7,59,120,0.22)] hover:shadow-[0_8px_22px_rgba(7,59,120,0.3)] transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Phone className="w-4 h-4 text-[#18B9B0]" aria-hidden="true" />
              <span>Call Now</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl border border-[#DDF2FF] bg-[#F4FAFF] text-[#073B78] hover:bg-[#DDF2FF] transition-colors cursor-pointer"
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-white border-t border-[#DDF2FF] shadow-lg"
          >
            <nav
              className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1.5"
              aria-label="Mobile Navigation"
            >
              {siteConfig.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(item.href, item.id);
                    }}
                    className={`px-4 py-3 rounded-xl text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#073B78] text-white"
                        : "text-[#073B78] hover:bg-[#F4FAFF]"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}

              <div className="pt-2 mt-2 border-t border-[#DDF2FF] flex flex-col gap-2">
                <a
                  href={siteConfig.contact.primaryCallHref}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#073B78] text-white font-semibold py-3 px-5 rounded-full shadow-md"
                >
                  <Phone className="w-4 h-4 text-[#18B9B0]" />
                  <span>Call Now — 8925420964</span>
                </a>
                <a
                  href={siteConfig.contact.phones[1].href}
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#F4FAFF] text-[#073B78] border border-[#DDF2FF] font-semibold py-2.5 px-5 rounded-full text-sm"
                >
                  <Phone className="w-4 h-4 text-[#18B9B0]" />
                  <span>Alternate: 7010918488</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
