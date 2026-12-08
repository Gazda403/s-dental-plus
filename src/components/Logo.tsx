import React from "react";

export default function Logo({
  className = "",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "dark";
}) {
  const isLightBg = variant === "light";

  return (
    <div className={`flex items-center gap-3.5 select-none ${className}`}>
      {/* Custom SVG Monogram inspired by S Dental Plus clinic emblem */}
      <div
        className={`relative w-11 h-11 flex-shrink-0 flex items-center justify-center rounded-xl border transition-colors ${
          isLightBg
            ? "bg-[#74c349]/12 border-[#459621]/30 shadow-[0_4px_16px_rgba(69,150,33,0.12)]"
            : "bg-[#74c349]/10 border-[#74c349]/40 shadow-[0_0_20px_rgba(116,195,73,0.2)]"
        }`}
      >
        <svg
          viewBox="0 0 48 48"
          className="w-8 h-8"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M15.5 9C11.2 9 8 12.6 8 17.5C8 22.8 11.1 26.8 12.8 32.8C13.9 36.7 15.1 40 17.3 40C19.3 40 20.1 35.8 21.8 32.5C22.7 30.8 25.3 30.8 26.2 32.5C27.9 35.8 28.7 40 30.7 40C32.9 40 34.1 36.7 35.2 32.8C36.9 26.8 40 22.8 40 17.5C40 12.6 36.8 9 32.5 9C29.4 9 27.1 10.6 24 10.6C20.9 10.6 18.6 9 15.5 9Z"
            stroke={isLightBg ? "#459621" : "#74c349"}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M24 16.5V23.5M20.5 20H27.5"
            stroke={isLightBg ? "#74c349" : "#9ae06c"}
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </svg>
      </div>

      {/* Brand Text */}
      <div className="flex flex-col justify-center leading-none">
        <div className="flex items-baseline gap-1.5 text-[20px] md:text-[23px] font-black uppercase tracking-wider">
          <span className={isLightBg ? "text-[#459621]" : "text-[#74c349]"}>S</span>
          <span
            className={`font-light tracking-[0.06em] ${
              isLightBg ? "text-[#0f291b]" : "text-white"
            }`}
          >
            DENTAL
          </span>
          <span
            className={`tracking-[0.05em] ${
              isLightBg ? "text-[#459621]" : "text-[#74c349]"
            }`}
          >
            PLUS
          </span>
        </div>
        <span
          className={`text-[8px] md:text-[8.5px] tracking-[0.18em] uppercase mt-1 font-semibold block whitespace-nowrap ${
            isLightBg ? "text-[#0f291b]/55" : "text-white/50"
          }`}
        >
          Specijalistička stomatološka ordinacija · Zrenjanin
        </span>
      </div>
    </div>
  );
}
