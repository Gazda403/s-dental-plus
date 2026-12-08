"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import Logo from "./Logo";

const NAV_ITEMS = [
  { label: "Usluge", href: "#usluge", isRoute: false },
  { label: "O nama", href: "#o-nama", isRoute: false },
  { label: "Cenovnik", href: "/cenovnik", isRoute: true },
  { label: "Galerija", href: "/galerija", isRoute: true },
  { label: "Kontakt", href: "#kontakt", isRoute: false },
];

export default function HeroSection() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <section
      id="hero"
      className="relative min-h-screen w-full overflow-hidden flex flex-col"
    >
      {/* ─── BACKGROUND IMAGE ─────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/clinic/01.jpg"
          alt="Enterijer stomatološke ordinacije S Dental Plus u Zrenjaninu"
          fill
          priority
          quality={95}
          className="object-cover object-center"
          sizes="100vw"
        />

        {/* Deep botanical forest left-to-right gradient */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(6,17,11,0.95) 0%, rgba(9,24,16,0.88) 44%, rgba(11,30,20,0.48) 72%, rgba(6,17,11,0.18) 100%)",
          }}
        />

        {/* Subtle bottom vignette */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(6,17,11,0.72) 0%, transparent 42%)",
          }}
        />
      </div>

      {/* ─── NAVBAR ───────────────────────────────────────────── */}
      <nav className="relative z-30 flex items-center justify-between px-6 md:px-14 lg:px-20 pt-7">
        <Link href="/" aria-label="S Dental Plus početna">
          <Logo className="animate-fade-in delay-100" />
        </Link>

        {/* Nav links – desktop */}
        <div className="hidden lg:flex items-center gap-9 animate-fade-in delay-200">
          {NAV_ITEMS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                href={item.href}
                className="text-white/75 hover:text-[#74c349] text-sm font-medium tracking-widest uppercase transition-colors duration-300"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                className="text-white/75 hover:text-[#74c349] text-sm font-medium tracking-widest uppercase transition-colors duration-300"
              >
                {item.label}
              </a>
            )
          )}
        </div>

        {/* Desktop Nav CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href="tel:+381652105577"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/25 text-white text-sm font-medium tracking-wide hover:border-[#74c349] hover:text-[#74c349] transition-all duration-300 animate-fade-in delay-300"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
              />
            </svg>
            +381 65 210 5577
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 rounded-full border border-white/20 bg-white/5 flex items-center justify-center text-white hover:border-[#74c349] transition-colors"
            aria-label={mobileMenuOpen ? "Zatvori meni" : "Otvori meni"}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="lg:hidden relative z-30 mx-6 mt-4 rounded-2xl bg-[#091810]/95 backdrop-blur-xl border border-white/15 p-5 flex flex-col gap-3 shadow-2xl">
          {NAV_ITEMS.map((item) =>
            item.isRoute ? (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/85 hover:text-[#74c349] text-sm font-semibold tracking-widest uppercase py-2 border-b border-white/5 last:border-b-0"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-white/85 hover:text-[#74c349] text-sm font-semibold tracking-widest uppercase py-2 border-b border-white/5 last:border-b-0"
              >
                {item.label}
              </a>
            )
          )}
        </div>
      )}

      {/* ─── MAIN CONTENT ─────────────────────────────────────── */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="w-full px-6 md:px-14 lg:px-20 py-14 md:py-0">
          <div className="max-w-[780px]">
            {/* Kicker / Badge */}
            <div className="animate-fade-in-up delay-200 mb-6 inline-flex items-center gap-3">
              <span
                className="inline-block w-8 h-px"
                style={{ background: "#74c349" }}
              />
              <span
                className="text-xs font-semibold tracking-[0.22em] uppercase"
                style={{ color: "#74c349" }}
              >
                Stomatološka ordinacija · Zrenjanin
              </span>
            </div>

            {/* Main H1 Headline */}
            <h1
              className="animate-fade-in-up delay-300 text-white font-black uppercase leading-none tracking-tight mb-6"
              style={{
                fontSize: "clamp(3.2rem, 8.8vw, 7.6rem)",
                lineHeight: "0.94",
                letterSpacing: "-0.02em",
              }}
            >
              <span className="block">Zdrav</span>
              <span className="block" style={{ color: "#74c349" }}>
                osmeh.
              </span>
              <span className="block">Bez bola</span>
              <span className="block">i straha.</span>
            </h1>

            {/* Divider line */}
            <div
              className="animate-fade-in-up delay-400 mb-7 h-px w-24"
              style={{ background: "rgba(255,255,255,0.22)" }}
            />

            {/* Sub-headline */}
            <p
              className="animate-fade-in-up delay-500 text-white/75 font-light leading-relaxed mb-10 max-w-[540px]"
              style={{ fontSize: "clamp(0.95rem, 1.55vw, 1.15rem)" }}
            >
              Naš pristup savremenoj stomatologiji zasniva se na{" "}
              <span className="text-white font-semibold">
                potpuno bezbolnom tretmanu
              </span>
              , najkvalitetnijim materijalima i želji da kod nas dobijete više.{" "}
              <span style={{ color: "#9ae06c" }} className="font-semibold">
                Stomatološki pregledi i konsultacije su besplatni.
              </span>
            </p>

            {/* CTA Block */}
            <div className="animate-fade-in-up delay-600 flex flex-col sm:flex-row items-start sm:items-center gap-5">
              <a
                id="cta-zakazi"
                href="#kontakt"
                className="btn-glow group relative inline-flex items-center gap-3 rounded-full px-8 py-4 font-bold text-sm tracking-widest uppercase text-[#06110b] overflow-hidden transition-transform duration-300 hover:scale-105 active:scale-95"
                style={{ background: "linear-gradient(135deg, #74c349, #9ae06c)" }}
              >
                <span className="relative z-10">Zakažite Besplatan Pregled</span>
                <svg
                  className="w-4 h-4 relative z-10 transition-transform duration-300 group-hover:translate-x-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2.5}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
                <span
                  className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{
                    background:
                      "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)",
                    backgroundSize: "200% 100%",
                    animation: "shimmer 1.2s linear infinite",
                  }}
                />
              </a>

              {/* Location & Hours */}
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-white/75 text-xs font-medium tracking-wide">
                  <svg
                    className="w-3.5 h-3.5 flex-shrink-0"
                    style={{ color: "#74c349" }}
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                  </svg>
                  Jug Bogdana 14, 23000 Zrenjanin
                </div>
                <div className="flex items-center gap-2 text-white/75 text-xs font-medium tracking-wide">
                  <svg
                    className="w-3.5 h-3.5 flex-shrink-0"
                    style={{ color: "#74c349" }}
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  Pon – Pet: 09–13h i 14–20h
                </div>
              </div>
            </div>

            {/* Trust badges */}
            <div className="animate-fade-in-up delay-700 mt-14 flex flex-wrap items-center gap-8">
              {[
                { num: "0 RSD", label: "Pregled i konsultacije" },
                { num: "100%", label: "Bezbolni tretmani" },
                { num: "10+", label: "Godina tradicije" },
              ].map(({ num, label }) => (
                <div key={label} className="flex flex-col">
                  <span
                    className="text-2xl font-black leading-none"
                    style={{ color: "#74c349" }}
                  >
                    {num}
                  </span>
                  <span className="text-white/55 text-xs font-medium tracking-widest uppercase mt-1">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── SCROLL INDICATOR ─────────────────────────────────── */}
      <div className="relative z-10 flex justify-start px-6 md:px-14 lg:px-20 pb-10 animate-fade-in delay-800">
        <div className="flex flex-col items-center gap-2">
          <span className="text-white/35 text-[10px] tracking-[0.3em] uppercase rotate-90 origin-center mb-3">
            Scroll
          </span>
          <div
            className="w-px h-12 opacity-40"
            style={{
              background: "linear-gradient(to bottom, #74c349, transparent)",
            }}
          />
        </div>
      </div>
    </section>
  );
}
