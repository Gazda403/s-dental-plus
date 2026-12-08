"use client";

import { useState, useCallback } from "react";
import Image from "next/image";
import { motion } from "framer-motion";

// ─────────────────────────────────────────────
// DATA
// ─────────────────────────────────────────────
const CASES = [
  {
    id: 1,
    label: "Oralna hirurgija i implantologija",
    before: "/images/beforeandafter/before-1.png",
    after: "/images/beforeandafter/after-1.png",
  },
  {
    id: 2,
    label: "Estetska korekcija",
    before: "/images/beforeandafter/before-2.png",
    after: "/images/beforeandafter/after-2.png",
  },
  {
    id: 3,
    label: "Keramičke krunice i protetika",
    before: "/images/beforeandafter/before-3.png",
    after: "/images/beforeandafter/after-3.png",
  },
];

// ─────────────────────────────────────────────
// CARD
// ─────────────────────────────────────────────
function BeforeAfterCard({
  caseItem,
}: {
  caseItem: (typeof CASES)[0];
}) {
  const [touched, setTouched] = useState(false);

  const handleTouch = useCallback(() => {
    setTouched((prev) => !prev);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className={`group relative rounded-3xl overflow-hidden cursor-pointer select-none
        bg-white border-4 border-white shadow-[0_14px_40px_rgba(15,41,27,0.12)]
        ${touched ? "is-touched" : ""}
      `}
      style={{ aspectRatio: "4/5" }}
      onClick={handleTouch}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && handleTouch()}
      aria-label={`Pogledajte transformaciju: ${caseItem.label}`}
    >
      {/* Subtle inner border glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl z-30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          boxShadow: "inset 0 0 0 2px rgba(116,195,73,0.65)",
        }}
      />

      {/* BEFORE image */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out z-10
          ${touched ? "opacity-0" : "opacity-100"}
          group-hover:opacity-0`}
      >
        <Image
          src={caseItem.before}
          alt={`Pre tretmana – ${caseItem.label}`}
          fill
          className="object-cover object-center"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(15,41,27,0.45) 0%, transparent 40%)",
          }}
        />
      </div>

      {/* AFTER image */}
      <div
        className={`absolute inset-0 transition-opacity duration-700 ease-in-out z-20
          ${touched ? "opacity-100" : "opacity-0"}
          group-hover:opacity-100`}
      >
        <Image
          src={caseItem.after}
          alt={`Posle tretmana – ${caseItem.label}`}
          fill
          className="object-cover object-center"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, rgba(69,150,33,0.22) 0%, transparent 45%)",
          }}
        />
      </div>

      {/* Label badge */}
      <div
        className="absolute top-4 left-4 z-40 rounded-full px-3.5 py-1.5 text-[11px] font-bold tracking-wider uppercase text-[#0f291b] border border-[#0f291b]/10 shadow-sm"
        style={{ background: "rgba(255,255,255,0.92)", backdropFilter: "blur(8px)" }}
      >
        {caseItem.label}
      </div>

      {/* PRE / POSLE badge */}
      <div
        className="absolute bottom-5 left-1/2 -translate-x-1/2 z-40 flex items-center rounded-full overflow-hidden shadow-xl bg-white/95 border border-[#0f291b]/10"
        style={{ backdropFilter: "blur(12px)" }}
      >
        <div
          className={`pre-badge px-5 py-2 text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 ease-in-out ${
            touched ? "text-[#0f291b]/35" : "bg-[#0f291b] text-white"
          }`}
        >
          Pre
        </div>

        <div className="w-px h-5 bg-[#0f291b]/10" />

        <div
          className={`posle-badge px-5 py-2 text-[11px] font-bold tracking-[0.2em] uppercase transition-all duration-500 ease-in-out ${
            touched
              ? "text-white"
              : "text-[#0f291b]/40"
          }`}
          style={{ background: touched ? "#459621" : undefined }}
        >
          Posle
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// MAIN SECTION (Crisp Pure White)
// ─────────────────────────────────────────────
export default function BeforeAfterGallery() {
  return (
    <section
      id="transformacija"
      className="relative w-full overflow-hidden bg-white"
      style={{
        paddingTop: "96px",
        paddingBottom: "96px",
      }}
    >
      <style>{`
        #transformacija .group:hover .posle-badge {
          background: #459621 !important;
          color: #ffffff !important;
        }
        #transformacija .group:hover .pre-badge {
          background: transparent !important;
          color: rgba(15,41,27,0.35) !important;
        }
      `}</style>

      {/* Subtle botanical dot pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(rgba(69,150,33,0.12) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Section Header */}
      <div className="relative z-10 text-center px-6 mb-16">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 text-[10px] font-bold tracking-[0.3em] uppercase mb-5"
          style={{ color: "#459621" }}
        >
          <span className="inline-block w-8 h-px bg-[#459621]" />
          Vaš novi osmeh
          <span className="inline-block w-8 h-px bg-[#459621]" />
        </motion.span>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="text-[#0f291b] font-black text-4xl md:text-6xl uppercase leading-tight tracking-tight"
        >
          Pogledajte
          <br />
          <span style={{ color: "#459621" }}>transformaciju</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.16 }}
          className="text-[#0f291b]/60 text-sm mt-5 max-w-sm mx-auto leading-relaxed"
        >
          Pređite mišem preko slike da vidite rezultat.
          <br />
          <span className="text-[#0f291b]/45 text-xs">Na mobilnom: tapnite karticu.</span>
        </motion.p>
      </div>

      {/* Grid */}
      <div className="relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-7">
          {CASES.map((caseItem, index) => (
            <motion.div
              key={caseItem.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: (index % 3) * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <BeforeAfterCard caseItem={caseItem} />
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Row */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="relative z-10 text-center mt-16"
      >
        <p className="text-[#0f291b]/50 text-xs font-semibold tracking-widest uppercase mb-5">
          Stvarni rezultati naših pacijenata
        </p>
        <a
          href="#kontakt"
          className="inline-flex items-center gap-3 px-8 py-4 rounded-full font-bold text-sm tracking-wider uppercase text-white transition-all duration-300 hover:scale-105 shadow-[0_10px_30px_rgba(69,150,33,0.28)]"
          style={{
            background: "linear-gradient(135deg, #459621, #74c349)",
          }}
        >
          Zakažite konsultaciju
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </a>
      </motion.div>
    </section>
  );
}
