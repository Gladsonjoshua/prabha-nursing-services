"use client";

import React from "react";
import { Mail, MapPin, Phone, Share2 } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { BrandLogo } from "./BrandLogo";

interface FooterProps {
  onSelectService?: (serviceId: string) => void;
}

export function Footer({ onSelectService }: FooterProps) {
  const { phones, email, address } = siteConfig.contact;
  const featuredServices = siteConfig.servicesSection.services.slice(0, 6);

  const scrollTo = (href: string) => {
    const target = document.getElementById(href.replace("#", ""));
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleServiceLink = (serviceId: string) => {
    onSelectService?.(serviceId);
    scrollTo("#services");
  };

  return (
    <footer className="bg-[#052A56] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("#home");
              }}
              className="inline-block"
            >
              <BrandLogo variant="dark" />
            </a>

            <p className="text-sm text-[#DDF2FF]/85 leading-relaxed max-w-sm">
              Reliable and compassionate home nursing care for elderly,
              bedridden, and post-hospital patients across Chennai.
            </p>

            <p className="font-script text-2xl text-[#9FE7E3]">
              &ldquo;{siteConfig.brand.footerTagline}&rdquo;
            </p>

            {/* Configurable Social Media Links */}
            <div className="pt-1">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#9FE7E3]/80 mb-2">
                Social Channels
              </p>
              <div className="flex flex-wrap items-center gap-2">
                {siteConfig.socialLinks.map((social) =>
                  social.enabled && social.url ? (
                    <a
                      key={social.id}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/10 hover:bg-[#18B9B0] text-white px-3 py-1.5 rounded-full transition-colors"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>{social.label}</span>
                    </a>
                  ) : (
                    <span
                      key={social.id}
                      title={`${social.label} link can be configured in siteConfig.ts`}
                      className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/5 text-white/50 border border-white/10 px-3 py-1.5 rounded-full select-none"
                    >
                      {social.label}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#9FE7E3] mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {siteConfig.navigation.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.href);
                    }}
                    className="text-[#DDF2FF]/85 hover:text-[#18B9B0] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div className="lg:col-span-3">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#9FE7E3] mb-4">
              Nursing Services
            </h3>
            <ul className="space-y-2.5 text-sm">
              {featuredServices.map((service) => (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => handleServiceLink(service.id)}
                    className="text-left text-[#DDF2FF]/85 hover:text-[#18B9B0] transition-colors cursor-pointer"
                  >
                    {service.title}
                  </button>
                </li>
              ))}
              <li>
                <a
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo("#services");
                  }}
                  className="text-xs font-bold text-[#18B9B0] hover:underline"
                >
                  View All {siteConfig.servicesSection.services.length} Services →
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-3.5">
            <h3 className="text-sm font-extrabold uppercase tracking-wider text-[#9FE7E3] mb-4">
              Contact Info
            </h3>

            <div className="flex items-start gap-2.5 text-sm text-[#DDF2FF]/90">
              <Phone
                className="w-4 h-4 text-[#18B9B0] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="flex flex-col gap-0.5">
                {phones.map((phone) => (
                  <a
                    key={phone.display}
                    href={phone.href}
                    className="hover:text-white font-semibold transition-colors"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-[#DDF2FF]/90">
              <Mail
                className="w-4 h-4 text-[#18B9B0] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <a
                href={email.href}
                className="hover:text-white transition-colors break-all"
              >
                {email.display}
              </a>
            </div>

            <div className="flex items-start gap-2.5 text-sm text-[#DDF2FF]/85">
              <MapPin
                className="w-4 h-4 text-[#18B9B0] shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <p className="leading-relaxed">{address.fullSingleLine}</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#DDF2FF]/75 text-center sm:text-left">
          <p>
            © {siteConfig.brand.copyrightYear} {siteConfig.brand.name}. All
            Rights Reserved.
          </p>
          <p className="text-[#9FE7E3] font-medium">
            {siteConfig.brand.city} • 24 Hour Home Nursing Care
          </p>
        </div>
      </div>
    </footer>
  );
}
