import React from "react";
import { siteConfig } from "@/config/siteConfig";

interface BrandMarkProps {
  variant?: "light" | "dark";
  className?: string;
}

/**
 * Compact vector emblem combining a care heart, home silhouette, and medical cross
 * in navy blue (#073B78), teal (#18B9B0), and white (#FFFFFF).
 */
export function BrandMark({
  variant = "light",
  className = "w-11 h-11 sm:w-12 sm:h-12",
}: BrandMarkProps) {
  const isDark = variant === "dark";

  return (
    <div
      className={`relative flex items-center justify-center shrink-0 ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
      >
        {/* Outer Heart Silhouette */}
        <path
          d="M32 56.5C32 56.5 6.5 40.5 6.5 21.8C6.5 13.3 13.2 7 21.2 7C26.1 7 29.9 9.5 32 13.2C34.1 9.5 37.9 7 42.8 7C50.8 7 57.5 13.3 57.5 21.8C57.5 40.5 32 56.5 32 56.5Z"
          fill={isDark ? "#0A4A94" : "#073B78"}
          stroke={isDark ? "#18B9B0" : "#073B78"}
          strokeWidth="2"
          strokeLinejoin="round"
        />

        {/* Teal Caring Ribbon Accent along right curve */}
        <path
          d="M42.8 9.2C49.5 9.2 55 14.5 55 21.7C55 36.2 37.4 49.4 32 53.3C38.5 47.4 49.8 35.1 49.8 22.1C49.8 15.8 46.1 11.4 40.9 9.5C41.5 9.3 42.1 9.2 42.8 9.2Z"
          fill="#18B9B0"
        />

        {/* Inner Home Silhouette */}
        <path
          d="M32 18.8L18.8 29.8V43.4C18.8 44.5 19.7 45.4 20.8 45.4H43.2C44.3 45.4 45.2 44.5 45.2 43.4V29.8L32 18.8Z"
          fill="#FFFFFF"
        />

        {/* Medical Cross centered inside the Home */}
        <path
          d="M29.9 28.4H34.1V32.6H38.3V36.8H34.1V41H29.9V36.8H25.7V32.6H29.9V28.4Z"
          fill="#18B9B0"
        />
      </svg>
    </div>
  );
}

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
      <BrandMark
        variant={variant}
        className={compact ? "w-9 h-9" : "w-11 h-11 sm:w-12 sm:h-12"}
      />

      {/* Modern Healthcare Wordmark & Tagline */}
      <div className="flex flex-col leading-tight">
        <div className="flex items-baseline gap-1.5 flex-wrap">
          <span
            className={`font-extrabold tracking-tight ${
              compact ? "text-base sm:text-lg" : "text-lg sm:text-[21px]"
            } ${isDark ? "text-white" : "text-[#073B78]"}`}
          >
            {siteConfig.brand.shortName}
          </span>
          <span
            className={`font-bold tracking-tight ${
              compact ? "text-xs sm:text-sm" : "text-sm sm:text-[15px]"
            } ${isDark ? "text-[#DDF2FF]" : "text-[#0E4D92]"}`}
          >
            Nursing Services
          </span>
        </div>

        <div className="flex items-center gap-1.5 mt-0.5">
          <span
            className={`w-3.5 h-[2px] rounded-full ${
              isDark ? "bg-[#18B9B0]" : "bg-[#18B9B0]"
            }`}
            aria-hidden="true"
          />
          <span
            className={`font-script text-sm sm:text-[16px] leading-none ${
              isDark ? "text-[#9FE7E3]" : "text-[#149A93]"
            }`}
          >
            {siteConfig.brand.tagline}
          </span>
        </div>
      </div>
    </div>
  );
}
