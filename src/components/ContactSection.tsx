"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import {
  getGoogleMapsEmbedUrl,
  getGoogleMapsExternalUrl,
  getWhatsAppHref,
  siteConfig,
} from "@/config/siteConfig";

export function ContactSection() {
  const { phones, email, address, whatsapp } = siteConfig.contact;
  const whatsappHref = getWhatsAppHref();

  return (
    <section
      id="contact"
      className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-[#18B9B0] mb-2">
            24 Hour Home Nursing Desk
          </span>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#073B78] tracking-tight">
            Contact Us Today
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#3B5978]">
            Reach out for compassionate, dependable home nursing support in
            Chrompet and across Chennai.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Contact Details Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 rounded-3xl bg-gradient-to-br from-[#073B78] to-[#052A56] text-white p-7 sm:p-8 shadow-[0_18px_45px_rgba(7,59,120,0.18)] flex flex-col justify-between"
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                  {siteConfig.brand.name}
                </h3>
                <p className="font-script text-xl text-[#9FE7E3] mt-0.5">
                  {siteConfig.brand.tagline}
                </p>
              </div>

              {/* Address */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                  <MapPin className="w-5 h-5 text-[#18B9B0]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#9FE7E3]">
                    Address
                  </p>
                  <address className="not-italic text-sm sm:text-[15px] text-white/95 leading-relaxed mt-1">
                    {address.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </div>
              </div>

              {/* Phones */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Phone className="w-5 h-5 text-[#18B9B0]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#9FE7E3]">
                    Phone Numbers
                  </p>
                  <div className="flex flex-col gap-1 mt-1">
                    {phones.map((phone) => (
                      <a
                        key={phone.display}
                        href={phone.href}
                        className="text-base sm:text-lg font-bold text-white hover:text-[#9FE7E3] transition-colors"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/10 border border-white/15 flex items-center justify-center shrink-0 mt-0.5">
                  <Mail className="w-5 h-5 text-[#18B9B0]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#9FE7E3]">
                    Email
                  </p>
                  <a
                    href={email.href}
                    className="text-sm sm:text-base font-semibold text-white hover:text-[#9FE7E3] transition-colors break-all mt-1 inline-block"
                  >
                    {email.display}
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 pt-6 border-t border-white/15 space-y-3">
              <div className="flex flex-wrap gap-3">
                <a
                  href={siteConfig.contact.primaryCallHref}
                  className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 bg-[#18B9B0] hover:bg-[#14A39B] text-white font-bold text-sm px-4 py-3 rounded-full shadow-md transition-all hover:-translate-y-0.5"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>

                <a
                  href={email.href}
                  className="flex-1 min-w-[130px] inline-flex items-center justify-center gap-2 bg-white text-[#073B78] hover:bg-[#DDF2FF] font-bold text-sm px-4 py-3 rounded-full shadow-md transition-all hover:-translate-y-0.5"
                >
                  <Mail className="w-4 h-4 text-[#073B78]" />
                  <span>Email Us</span>
                </a>
              </div>

              {whatsappHref ? (
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB857] text-white font-bold text-sm px-5 py-3 rounded-full shadow-md transition-all"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp Us</span>
                </a>
              ) : (
                <div className="space-y-1">
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    title={whatsapp.pendingLabel}
                    className="w-full inline-flex items-center justify-center gap-2 bg-white/10 text-white/60 border border-white/15 font-semibold text-sm px-5 py-3 rounded-full cursor-not-allowed"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp (Pending Number Confirmation)</span>
                  </button>
                  <p className="text-[11px] text-[#DDF2FF]/75 text-center">
                    WhatsApp link remains inactive until the official number is
                    confirmed. Please call {phones[0].display} or{" "}
                    {phones[1].display}.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* Google Maps Location Section */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-7 rounded-3xl overflow-hidden border border-[#DDF2FF] bg-[#F4FAFF] shadow-[0_12px_36px_rgba(7,59,120,0.08)] flex flex-col"
          >
            <div className="px-6 py-4 bg-white border-b border-[#DDF2FF] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-5 h-5 text-[#18B9B0]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm sm:text-base font-extrabold text-[#073B78]">
                    Our Location — Chrompet, Chennai
                  </h3>
                  <p className="text-xs text-[#3B5978]">
                    Postal Colony, Senthil Nagar, Chrompet, Chennai – 600044
                  </p>
                </div>
              </div>

              <a
                href={getGoogleMapsExternalUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#073B78] hover:text-[#18B9B0] bg-[#F4FAFF] hover:bg-[#DDF2FF] px-3.5 py-2 rounded-full border border-[#DDF2FF] transition-colors"
              >
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="relative flex-1 min-h-[320px] sm:min-h-[380px] w-full bg-[#E8F6FF]">
              <iframe
                title="Prabha Nursing Services Location Map"
                src={getGoogleMapsEmbedUrl()}
                className="absolute inset-0 w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
