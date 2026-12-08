"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

// ─────────────────────────────────────────────
// DATA – S DENTAL PLUS SERVICES
// ─────────────────────────────────────────────
const SERVICES = [
  {
    id: 0,
    title: "Konzervativna stomatologija",
    color: "#74c349",
    description:
      "Restauracija oštećenih zuba uzrokovanih karijesom ili prelomom izradom savremenih kompozitnih ispuna, profilaktične mere, poliranje zuba i edukacija za dugoročno očuvanje prirodnih zuba.",
    image: "/images/clinic/01.jpg",
  },
  {
    id: 1,
    title: "Oralna hirurgija i implantologija",
    color: "#34d399",
    description:
      "Specijalističko uklanjanje granuloma, cista, zaostalih korenova i prelomljenih zuba, kao i savremena ugradnja zubnih implantata — potpuno bezbolno i uz maksimalnu sigurnost.",
    image: "/images/clinic/08.jpg",
  },
  {
    id: 2,
    title: "Stomatološka protetika",
    color: "#9ae06c",
    description:
      "Izrada vrhunskih protetskih nadoknada — keramičkih krunica, mostova i savremenih proteza — u cilju potpune funkcionalne i estetske restauracije vašeg osmeha.",
    image: "/images/clinic/09.jpg",
  },
  {
    id: 3,
    title: "Estetska stomatologija",
    color: "#86efac",
    description:
      "Bezbedno beljenje zuba, estetske kompozitne nadogradnje i završno poliranje uz najkvalitetnije materijale koji poštuju prirodnu boju i harmoniju vašeg lica.",
    image: "/images/clinic/05.jpg",
  },
  {
    id: 4,
    title: "Ortodoncija",
    color: "#a3e635",
    description:
      "Terapijska korekcija nepravilnosti položaja zuba i vilica korišćenjem savremenih pokretnih i fiksnih ortodontskih aparata za decu i odrasle.",
    image: "/images/clinic/14.jpg",
  },
  {
    id: 5,
    title: "Dečija i preventivna stomatologija",
    color: "#5eead4",
    description:
      "Briga o zubima mališana od prvog mlečnog zuba. Uz mnogo strpljenja, iskustva i saradnju sa roditeljima otklanjamo dečiji strah i gradimo zdrave navike za ceo život.",
    image: "/images/clinic/02.jpg",
  },
  {
    id: 6,
    title: "Parodontologija",
    color: "#bef264",
    description:
      "Ciljane terapijske procedure u lečenju obolelog potpornog aparata zuba (desni, kost, zubni cement) radi sprečavanja parodontopatije i očuvanja stabilnosti zuba.",
    image: "/images/clinic/12.jpg",
  },
];

// ─────────────────────────────────────────────
// ORBITAL POSITION CALCULATOR
// ─────────────────────────────────────────────
function getOrbitPosition(
  index: number,
  total: number,
  rx: number,
  ry: number
) {
  const angleOffset = -Math.PI / 2 - Math.PI / total;
  const angle = angleOffset + (index * 2 * Math.PI) / total;
  return {
    x: Math.cos(angle) * rx,
    y: Math.sin(angle) * ry,
    angle,
  };
}

// ─────────────────────────────────────────────
// ORBIT CARD
// ─────────────────────────────────────────────
function OrbitCard({
  service,
  isActive,
  onClick,
  position,
}: {
  service: (typeof SERVICES)[0];
  isActive: boolean;
  onClick: () => void;
  position: { x: number; y: number };
}) {
  return (
    <motion.div
      onClick={onClick}
      className="absolute cursor-pointer"
      style={{ left: "50%", top: "50%" }}
      animate={{
        x: position.x - 150,
        y: isActive
          ? position.y - 55
          : [
              position.y - 55 - 4,
              position.y - 55 + 4,
              position.y - 55 - 4,
            ],
        scale: isActive ? 1.12 : 1,
        zIndex: isActive ? 40 : 25,
      }}
      transition={{
        x: { type: "spring", stiffness: 200, damping: 28 },
        y: isActive
          ? { type: "spring", stiffness: 200, damping: 28 }
          : {
              duration: 3 + (service.id % 3) * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
            },
        scale: { type: "spring", stiffness: 200, damping: 28 },
      }}
      whileHover={{ scale: isActive ? 1.12 : 1.06 }}
    >
      <div
        className="relative overflow-hidden rounded-2xl px-6 py-5 w-[300px] select-none"
        style={{
          background: isActive
            ? `linear-gradient(135deg, ${service.color}24 0%, ${service.color}10 100%)`
            : "rgba(255,255,255,0.05)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: isActive
            ? `1px solid ${service.color}65`
            : "1px solid rgba(255,255,255,0.12)",
          boxShadow: isActive
            ? `0 0 30px ${service.color}30, 0 4px 24px rgba(0,0,0,0.45)`
            : "0 4px 16px rgba(0,0,0,0.35)",
        }}
      >
        {isActive && (
          <div
            className="absolute inset-x-0 top-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${service.color}, transparent)`,
            }}
          />
        )}

        <div className="text-center w-full py-1">
          <span
            className="text-base font-bold leading-snug"
            style={{ color: isActive ? service.color : "rgba(255,255,255,0.92)" }}
          >
            {service.title}
          </span>
        </div>

        <motion.div
          className="absolute right-3.5 top-3.5 w-2 h-2 rounded-full"
          animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0 }}
          style={{ background: service.color }}
        />
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// EXPANDED PANEL
// ─────────────────────────────────────────────
function ExpandedPanel({
  service,
  onClose,
}: {
  service: (typeof SERVICES)[0];
  onClose: () => void;
}) {
  return (
    <motion.div
      key={service.id}
      initial={{ opacity: 0, y: 24, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.95 }}
      transition={{ type: "spring", stiffness: 260, damping: 30 }}
      className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-[680px] z-40"
    >
      <div
        className="rounded-3xl overflow-hidden"
        style={{
          background: "rgba(9,24,16,0.92)",
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          border: `1px solid ${service.color}35`,
          boxShadow: `0 24px 64px rgba(0,0,0,0.6), 0 0 60px ${service.color}18`,
        }}
      >
        <div
          className="h-0.5 w-full"
          style={{
            background: `linear-gradient(90deg, transparent 0%, ${service.color} 50%, transparent 100%)`,
          }}
        />

        <div className="flex flex-col sm:flex-row">
          <div className="relative sm:w-[220px] h-[160px] sm:h-auto flex-shrink-0">
            <Image
              src={service.image}
              alt={service.title}
              fill
              className="object-cover"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to right, transparent 55%, rgba(9,24,16,0.94) 100%)",
              }}
            />
          </div>

          <div className="flex flex-col justify-center px-7 py-6 flex-1 gap-3">
            <div className="flex items-center">
              <h3
                className="font-bold text-lg leading-tight"
                style={{ color: service.color }}
              >
                {service.title}
              </h3>
            </div>
            <p className="text-white/75 text-sm leading-relaxed">
              {service.description}
            </p>
            <div className="flex items-center gap-4 mt-2">
              <a
                href="#kontakt"
                className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase transition-all duration-300 hover:scale-105"
                style={{
                  background: service.color,
                  color: "#06110b",
                }}
              >
                Zakažite besplatan pregled
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <button
                onClick={onClose}
                className="text-white/45 hover:text-white/85 text-xs font-medium tracking-wider uppercase transition-colors"
              >
                ✕ Zatvori
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ─────────────────────────────────────────────
// ORBIT LINES (decorative SVG)
// ─────────────────────────────────────────────
function OrbitRings({ activeColor }: { activeColor: string | null }) {
  const baseGreen = "#74c349";
  const currentColor = activeColor || baseGreen;
  const isGlowActive = activeColor !== null;

  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 1340 900"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <radialGradient id="ringGrad" cx="50%" cy="50%" r="50%">
          <motion.stop
            offset="0%"
            animate={{
              stopColor: currentColor,
              stopOpacity: isGlowActive ? 0.22 : 0.14,
            }}
            transition={{ duration: 0.5 }}
          />
          <stop offset="100%" stopColor="transparent" stopOpacity="0" />
        </radialGradient>
      </defs>
      <motion.ellipse
        cx="670" cy="450" rx="520" ry="320"
        fill="none"
        animate={{
          stroke: isGlowActive ? currentColor : "rgba(255,255,255,0.04)",
          strokeWidth: isGlowActive ? 1.5 : 1,
          opacity: isGlowActive ? 0.5 : 1,
        }}
        transition={{ duration: 0.5 }}
        strokeDasharray="6 10"
      />
      <motion.ellipse
        cx="670" cy="450" rx="390" ry="240"
        fill="none"
        animate={{
          stroke: isGlowActive ? currentColor : "rgba(116,195,73,0.08)",
          strokeWidth: isGlowActive ? 1.5 : 1,
          opacity: isGlowActive ? 0.6 : 1,
        }}
        transition={{ duration: 0.5 }}
        strokeDasharray="3 8"
      />
      <motion.ellipse
        cx="670" cy="450" rx="260" ry="160"
        fill="none"
        animate={{
          stroke: isGlowActive ? currentColor : "rgba(255,255,255,0.06)",
          strokeWidth: isGlowActive ? 1.5 : 1,
          opacity: isGlowActive ? 0.7 : 1,
        }}
        transition={{ duration: 0.5 }}
      />
      <circle cx="670" cy="450" r="220" fill="url(#ringGrad)" />
    </svg>
  );
}

// ─────────────────────────────────────────────
// MOBILE LIST (stacked cards)
// ─────────────────────────────────────────────
function MobileList({
  activeId,
  setActiveId,
}: {
  activeId: number | null;
  setActiveId: (id: number | null) => void;
}) {
  return (
    <div className="flex flex-col gap-3 px-4 pb-10">
      {SERVICES.map((service) => {
        const isActive = activeId === service.id;
        return (
          <motion.div
            key={service.id}
            layout
            onClick={() => setActiveId(isActive ? null : service.id)}
          >
            <div
              className="rounded-2xl px-5 py-4 cursor-pointer"
              style={{
                background: isActive
                  ? `linear-gradient(135deg, ${service.color}20, ${service.color}08)`
                  : "rgba(255,255,255,0.05)",
                backdropFilter: "blur(12px)",
                border: isActive
                  ? `1px solid ${service.color}55`
                  : "1px solid rgba(255,255,255,0.1)",
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <span
                    className="font-bold text-base"
                    style={{ color: isActive ? service.color : "rgba(255,255,255,0.9)" }}
                  >
                    {service.title}
                  </span>
                </div>
                <motion.svg
                  animate={{ rotate: isActive ? 180 : 0 }}
                  className="w-4 h-4 text-white/40"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </motion.svg>
              </div>
            </div>

            <AnimatePresence>
              {isActive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <div
                    className="mt-1 rounded-2xl p-5"
                    style={{
                      background: "rgba(9,24,16,0.75)",
                      backdropFilter: "blur(16px)",
                      border: `1px solid ${service.color}28`,
                    }}
                  >
                    <div
                      className="h-0.5 w-16 rounded-full mb-4"
                      style={{ background: service.color }}
                    />
                    <p className="text-white/75 text-sm leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <a
                      href="#kontakt"
                      className="inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold tracking-wider uppercase"
                      style={{ background: service.color, color: "#06110b" }}
                    >
                      Zakažite pregled
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

// ─────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────
export default function ServiceOrbit() {
  const [activeId, setActiveId] = useState<number | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleCardClick = (id: number) => {
    setActiveId((prev) => (prev === id ? null : id));
  };

  const RX = 520;
  const RY = 320;

  const activeService = SERVICES.find((s) => s.id === activeId) ?? null;

  return (
    <section
      id="usluge"
      className="relative w-full overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #06110b 0%, #091810 55%, #06110b 100%)",
        minHeight: "100vh",
      }}
    >
      {/* ── Section Header ── */}
      <div className="relative z-10 pt-16 pb-4 text-center px-6">
        <span
          className="inline-flex items-center gap-3 text-[10px] font-semibold tracking-[0.28em] uppercase mb-4"
          style={{ color: "#74c349" }}
        >
          <span className="inline-block w-6 h-px bg-[#74c349]" />
          Naše Usluge
          <span className="inline-block w-6 h-px bg-[#74c349]" />
        </span>
        <h2 className="text-white font-black text-3xl md:text-5xl uppercase leading-tight tracking-tight">
          Sve za vaš osmeh
          <br />
          <span style={{ color: "#74c349" }}>na jednom mestu</span>
        </h2>
        <p className="text-white/50 text-sm mt-3 max-w-md mx-auto leading-relaxed">
          Kliknite na oblast stomatologije da saznate više o bezbolnom tretmanu
        </p>
      </div>

      {/* ── DESKTOP ORBIT LAYOUT ── */}
      <div
        ref={containerRef}
        className="hidden lg:block relative mx-auto z-10 scale-90 xl:scale-100 transition-all duration-300 origin-center"
        style={{ width: "1340px", height: "900px" }}
      >
        <OrbitRings activeColor={activeService?.color ?? null} />

        <div
          className="absolute pointer-events-none"
          style={{
            left: "50%",
            top: "50%",
            width: 880,
            height: 880,
            transform: "translate(-50%, -50%)",
            zIndex: 15,
          }}
        >
          <div
            className="absolute inset-0 rounded-full blur-3xl scale-125 transition-colors duration-500"
            style={{
              background: activeService
                ? `${activeService.color}33`
                : "rgba(116,195,73,0.2)",
            }}
          />
          <motion.div
            className="relative w-full h-full"
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            style={{
              maskImage: "radial-gradient(circle, black 40%, transparent 70%)",
              WebkitMaskImage: "-webkit-radial-gradient(circle, black 40%, transparent 70%)",
              filter: "hue-rotate(-85deg) saturate(1.15)",
            }}
          >
            <Image
              src="/images/tooth-3d.jpeg"
              alt="3D Zub – S Dental Plus Zrenjanin"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>

        {SERVICES.map((service, i) => {
          const pos = getOrbitPosition(i, SERVICES.length, RX, RY);
          return (
            <OrbitCard
              key={service.id}
              service={service}
              isActive={activeId === service.id}
              onClick={() => handleCardClick(service.id)}
              position={pos}
            />
          );
        })}

        <AnimatePresence mode="wait">
          {activeService && (
            <ExpandedPanel
              key={activeService.id}
              service={activeService}
              onClose={() => setActiveId(null)}
            />
          )}
        </AnimatePresence>
      </div>

      {/* ── MOBILE STACK LAYOUT ── */}
      <div className="lg:hidden mt-8 relative z-10">
        <div className="flex justify-center mb-6">
          <div className="relative" style={{ width: 320, height: 320 }}>
            <div
              className="absolute inset-0 rounded-full blur-2xl scale-150"
              style={{ background: "rgba(116,195,73,0.16)" }}
            />
            <motion.div
              className="relative w-full h-full"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              style={{
                maskImage: "radial-gradient(circle, black 40%, transparent 70%)",
                WebkitMaskImage: "-webkit-radial-gradient(circle, black 40%, transparent 70%)",
                filter: "hue-rotate(-85deg) saturate(1.15)",
              }}
            >
              <Image
                src="/images/tooth-3d.jpeg"
                alt="3D Zub – S Dental Plus Zrenjanin"
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </div>
        </div>

        <MobileList activeId={activeId} setActiveId={setActiveId} />
      </div>

      <div
        className="absolute bottom-0 inset-x-0 h-24 pointer-events-none"
        style={{
          background: "linear-gradient(to top, #06110b, transparent)",
        }}
      />
    </section>
  );
}
