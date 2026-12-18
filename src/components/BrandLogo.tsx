import React from "react";
import { siteConfig } from "@/config/siteConfig";

interface BrandLogoProps {
  variant?: "light" | "dark";
  compact?: boolean;
}

export function BrandLogo({
  variant = "light",
  compact = false,
}: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <div className="inline-flex items-center gap-2.5 sm:gap-3 select-none">
      {/* Heart + Home + Medical Cross Emblem */}
      <div
        className={`relative flex items-center justify-center shrink-0 ${
          compact ? "w-10 h-10" : "w-11 h-11 sm:w-12 sm:h-12"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 64 60"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full drop-shadow-xs"
        >
          {/* Outer Care Heart */}
          <path
            d="M32 54.5C32 54.5 7 39.4 7 20.8C7 12.6 13.4 6.5 21.1 6.5C25.8 6.5 29.9 8.9 32 12.5C34.1 8.9 38.2 6.5 42.9 6.5C50.6 6.5 57 12.6 57 20.8C57 39.4 32 54.5 32 54.5Z"
            fill={isDark ? "#0D4E99" : "#FFFFFF"}
            stroke="#E11D48"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          {/* Inner Home Roof & Body */}
          <path
            d="M32 18L19.5 28.2V41.5C19.5 42.6 20.4 43.5 21.5 43.5H42.5C43.6 43.5 44.5 42.6 44.5 41.5V28.2L32 18Z"
            fill={isDark ? "#18B9B0" : "#073B78"}
          />
          {/* Medical Cross */}
          <path
            d="M30 27.5H34V31.5H38V35.5H34V39.5H30V35.5H26V31.5H30V27.5Z"
            fill="#FFFFFF"
          />
        </svg>
      </div>

      {/* Brand Wordmark & Tagline */}
      <div className="flex flex-col leading-tight">
        <span
          className={`font-extrabold tracking-tight ${
            compact ? "text-lg" : "text-lg sm:text-xl"
          } ${isDark ? "text-white" : "text-[#073B78]"}`}
        >
          {siteConfig.brand.shortName}{" "}
          <span className="font-bold text-[0.82em] block sm:inline">
            Nursing Services
          </span>
        </span>
        <span
          className={`font-script text-sm sm:text-base leading-none mt-0.5 ${
            isDark ? "text-[#9FE7E3]" : "text-[#0D4E99]"
          }`}
        >
          {siteConfig.brand.tagline}
        </span>
      </div>
    </div>
  );
}
