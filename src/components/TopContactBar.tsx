import React from "react";
import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export function TopContactBar() {
  const { phones, email, address } = siteConfig.contact;

  return (
    <div className="bg-[#073B78] text-white text-xs sm:text-[13px] border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        {/* Phones & Email */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
          <div className="inline-flex items-center gap-1.5">
            <Phone className="w-3.5 h-3.5 text-[#18B9B0] shrink-0" aria-hidden="true" />
            <div className="flex items-center gap-1.5 font-medium">
              {phones.map((phone, idx) => (
                <React.Fragment key={phone.display}>
                  <a
                    href={phone.href}
                    className="hover:text-[#DDF2FF] transition-colors focus-visible:outline-none focus-visible:underline"
                    aria-label={`Call ${phone.display}`}
                  >
                    {phone.display}
                  </a>
                  {idx < phones.length - 1 && (
                    <span className="text-white/50" aria-hidden="true">
                      ,
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <span className="hidden sm:inline text-white/30" aria-hidden="true">
            |
          </span>

          <a
            href={email.href}
            className="inline-flex items-center gap-1.5 hover:text-[#DDF2FF] transition-colors font-medium truncate"
            aria-label={`Email ${email.display}`}
          >
            <Mail className="w-3.5 h-3.5 text-[#18B9B0] shrink-0" aria-hidden="true" />
            <span>{email.display}</span>
          </a>
        </div>

        {/* Address */}
        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-1.5 text-[#DDF2FF] hover:text-white transition-colors"
        >
          <MapPin className="w-3.5 h-3.5 text-[#18B9B0] shrink-0" aria-hidden="true" />
          <span className="truncate max-w-[440px] lg:max-w-none">
            {address.fullSingleLine}
          </span>
        </a>
      </div>
    </div>
  );
}
