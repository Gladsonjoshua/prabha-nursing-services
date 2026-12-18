"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { getWhatsAppHref, siteConfig } from "@/config/siteConfig";

export function FloatingContact() {
  const whatsappHref = getWhatsAppHref();
  const [showPendingNotice, setShowPendingNotice] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-3">
      {/* Polite Notice when WhatsApp number is not yet confirmed */}
      <AnimatePresence>
        {showPendingNotice && !whatsappHref && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="max-w-[250px] bg-white text-[#073B78] border border-[#DDF2FF] shadow-xl rounded-2xl p-3.5 text-xs leading-relaxed"
          >
            <p className="font-bold">WhatsApp Pending Confirmation</p>
            <p className="text-[#3B5978] mt-1">
              WhatsApp chat is inactive until the number is confirmed. Please
              call{" "}
              <a
                href={siteConfig.contact.primaryCallHref}
                className="font-bold text-[#073B78] underline"
              >
                {siteConfig.contact.phones[0].display}
              </a>
              .
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* WhatsApp Floating Button */}
      {whatsappHref ? (
        <motion.a
          href={whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          aria-label="Chat on WhatsApp"
          title="Chat on WhatsApp"
          className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.4)] flex items-center justify-center border-2 border-white"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.a>
      ) : (
        <motion.button
          type="button"
          onClick={() => setShowPendingNotice((prev) => !prev)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.96 }}
          aria-label="WhatsApp unavailable until number is confirmed"
          title="WhatsApp inactive until number is confirmed"
          className="w-12 h-12 sm:w-13 sm:h-13 rounded-full bg-[#94A3B8] text-white/95 shadow-lg flex items-center justify-center border-2 border-white cursor-not-allowed opacity-90"
        >
          <MessageCircle className="w-6 h-6" />
        </motion.button>
      )}

      {/* Call Now Floating Button */}
      <motion.a
        href={siteConfig.contact.primaryCallHref}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label={`Call ${siteConfig.contact.phones[0].display}`}
        title={`Call Now: ${siteConfig.contact.phones[0].display}`}
        className="relative w-13 h-13 sm:w-14 sm:h-14 rounded-full bg-[#073B78] hover:bg-[#052A56] text-white shadow-[0_10px_28px_rgba(7,59,120,0.4)] flex items-center justify-center border-2 border-white"
      >
        <span
          className="absolute inset-0 rounded-full bg-[#18B9B0]/40 animate-ping pointer-events-none"
          aria-hidden="true"
        />
        <Phone className="relative w-6 h-6 text-white" />
      </motion.a>
    </div>
  );
}
