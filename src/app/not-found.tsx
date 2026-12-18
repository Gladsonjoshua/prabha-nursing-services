import Link from "next/link";
import { Home, Phone } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F4FAFF] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-3xl border border-[#DDF2FF] shadow-[0_18px_45px_rgba(7,59,120,0.1)] p-8 text-center space-y-5">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-[#DDF2FF] text-[#073B78] flex items-center justify-center font-extrabold text-2xl">
          404
        </div>
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-[#073B78]">
            Page Not Found
          </h1>
          <p className="text-sm text-[#3B5978] leading-relaxed">
            The page you requested is unavailable. Return to{" "}
            {siteConfig.brand.name} to explore our 24-hour home nursing services.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#073B78] hover:bg-[#052A56] text-white text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            <Home className="w-4 h-4 text-[#18B9B0]" />
            <span>Back to Home</span>
          </Link>
          <a
            href={siteConfig.contact.primaryCallHref}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F4FAFF] hover:bg-[#DDF2FF] text-[#073B78] border border-[#DDF2FF] text-sm font-semibold px-5 py-2.5 rounded-full transition-colors"
          >
            <Phone className="w-4 h-4 text-[#18B9B0]" />
            <span>Call {siteConfig.contact.phones[0].display}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
