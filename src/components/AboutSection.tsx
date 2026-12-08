"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useRef } from "react";
import { Phone, ArrowRight, Stethoscope } from "lucide-react";

function AnimatedCounter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, {
    damping: 60,
    stiffness: 100,
  });
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, motionValue, value]);

  useEffect(() => {
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat("de-DE").format(Math.round(latest));
      }
    });
  }, [springValue]);

  return <span ref={ref}>0</span>;
}

const STATS = [
  { value: 7, suffix: "", label: "Specijalističkih Oblasti" },
  { value: 0, suffix: " RSD", label: "Pregled i Konsultacije" },
  { value: 10, suffix: "+", label: "Godina Poverenja u Zrenjaninu" },
  { value: 100, suffix: "%", label: "Fokus na Bezbolan Tretman" },
];

const DOCTORS = [
  {
    name: "Dr Siniša Drndarski",
    role: "Specijalista oralne hirurgije",
    focus:
      "Oralna hirurgija, implantologija, vađenje zuba i kompleksne intervencije bez bola.",
    phone: "+381 63 8042955",
    displayPhone: "+381 63 804 2955",
  },
  {
    name: "Dr Vladislava Grozdanov",
    role: "Doktor stomatologije",
    focus:
      "Konzervativna i estetska stomatologija, protetika, prevencija i rad sa najmlađim pacijentima.",
    phone: "+381 65 2105577",
    displayPhone: "+381 65 210 5577",
  },
];

const PILLARS = [
  {
    title: "Potpuno Bezbolan Tretman",
    description:
      "Naš pristup savremenoj stomatologiji zasniva se na bezbolnom, brzom i efikasnom radu kako biste kroz ceo proces stvaranja osmeha prošli sa lakoćom.",
  },
  {
    title: "Mladost, Stručnost i Posvećenost",
    description:
      "Pacijenti svih uzrasta na jednom mestu dobijaju punu pažnju, iskren savet i vrhunsku uslugu — sa željom da kod nas zaista dobijete više.",
  },
  {
    title: "Savremeni Aparati i Materijali",
    description:
      "Koristimo modernu stomatološku opremu i najkvalitetnije svetske materijale po pristupačnim cenama za dugotrajne i prirodne rezultate.",
  },
  {
    title: "Besplatan Pregled i Prevencija",
    description:
      "Bolje sprečiti nego lečiti — zato su stomatološki pregledi i konsultacije kod nas potpuno besplatni, uz detaljnu edukaciju o oralnoj higijeni.",
  },
];

export default function AboutSection() {
  return (
    <section
      id="o-nama"
      className="relative w-full py-24 overflow-hidden"
      style={{
        background:
          "linear-gradient(160deg, #ffffff 0%, #f1f9ec 38%, #dff0d6 70%, #ecf6e7 100%)",
      }}
    >
      {/* Botanical green corner glows */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 100% 100%, rgba(15,41,27,0.14) 0%, transparent 65%), radial-gradient(ellipse 50% 40% at 0% 0%, rgba(116,195,73,0.18) 0%, transparent 60%)",
        }}
      />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#74c349]/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* 1. HEADER AREA */}
        <div className="text-center mb-14">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#459621] uppercase tracking-widest text-[11px] font-bold mb-4"
          >
            O NAMA · S DENTAL PLUS
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-[#0f291b] font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight"
          >
            Mesto Gde Dobijate Više
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-5 text-[#0f291b]/75 text-base md:text-lg max-w-2xl mx-auto leading-relaxed"
          >
            U moderno opremljenoj ordinaciji u ulici Jug Bogdana 14 u Zrenjaninu brinemo o zdravlju i estetici vašeg osmeha — od prvog kontakta do završnog rezultata.
          </motion.p>
        </div>

        {/* 2. REAL CLINIC PHOTO SHOWCASE */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-8 relative aspect-[16/10] rounded-2xl md:rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(15,41,27,0.14)] border border-[#0f291b]/10 group"
          >
            <Image
              src="/images/clinic/09.jpg"
              alt="Enterijer stomatološke ordinacije S Dental Plus u Zrenjaninu"
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 66vw"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#06110b]/80 via-transparent to-transparent pointer-events-none" />
            <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#74c349] text-[#06110b] text-[10px] font-bold uppercase tracking-widest mb-2">
                  Zrenjanin · Jug Bogdana 14
                </span>
                <p className="text-white font-semibold text-base md:text-lg">
                  Moderan, prijatan ambijent u kom se osećate kao kod kuće
                </p>
              </div>
              <Link
                href="/galerija"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/15 hover:bg-[#74c349] hover:text-[#06110b] backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Pogledaj galeriju
                <ArrowRight size={14} />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 flex flex-col gap-6"
          >
            <div className="relative flex-1 min-h-[190px] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(15,41,27,0.12)] border border-[#0f291b]/10 group">
              <Image
                src="/images/clinic/01.jpg"
                alt="Stomatološka stolica i oprema u S Dental Plus"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
            <div className="relative flex-1 min-h-[190px] rounded-2xl overflow-hidden shadow-[0_10px_30px_rgba(15,41,27,0.12)] border border-[#0f291b]/10 group">
              <Image
                src="/images/clinic/02.jpg"
                alt="Ulaz u ordinaciju S Dental Plus"
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 1024px) 100vw, 33vw"
              />
            </div>
          </motion.div>
        </div>

        {/* 3. NUMBERS OF TRUST GRID */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10 mb-20">
          {STATS.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="text-4xl md:text-5xl font-black text-[#0f291b] mb-2 tracking-tighter flex items-center">
                <AnimatedCounter value={stat.value} />
                <span className="text-[#459621] ml-1">{stat.suffix}</span>
              </div>
              <p className="text-[#0f291b]/70 text-xs uppercase tracking-widest font-semibold max-w-[180px] leading-relaxed">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 4. DOCTORS SPOTLIGHT */}
        <div id="tim" className="mb-20">
          <div className="text-center mb-10">
            <p className="text-[#459621] uppercase tracking-widest text-[11px] font-bold mb-2">
              NAŠ STRUČNI TIM
            </p>
            <h3 className="text-[#0f291b] font-bold text-2xl md:text-3xl tracking-tight">
              Vaš Osmeh u Sigurnim Rukama
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {DOCTORS.map((doc, idx) => (
              <motion.div
                key={doc.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                className="bg-white/85 border border-[#0f291b]/10 rounded-3xl p-7 md:p-8 shadow-[0_8px_30px_rgba(15,41,27,0.08)] hover:border-[#74c349]/60 transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-[#0f291b] text-[#74c349] flex items-center justify-center flex-shrink-0">
                      <Stethoscope size={22} />
                    </div>
                    <div>
                      <h4 className="text-[#0f291b] font-bold text-xl leading-tight">
                        {doc.name}
                      </h4>
                      <p className="text-[#459621] text-xs font-bold uppercase tracking-wider mt-1">
                        {doc.role}
                      </p>
                    </div>
                  </div>
                  <p className="text-[#0f291b]/70 text-sm leading-relaxed mb-6">
                    {doc.focus}
                  </p>
                </div>

                <a
                  href={`tel:${doc.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#0f291b] hover:bg-[#153825] text-white text-xs font-bold uppercase tracking-wider px-5 py-3 transition-colors"
                >
                  <Phone size={14} className="text-[#74c349]" />
                  <span>{doc.displayPhone}</span>
                </a>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 5. VALUE PILLARS GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {PILLARS.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.15 + index * 0.08 }}
              className="bg-white/80 border border-[#0f291b]/10 rounded-2xl p-8 backdrop-blur-sm shadow-[0_4px_20px_rgba(15,41,27,0.06)] hover:bg-white hover:shadow-[0_8px_30px_rgba(15,41,27,0.12)] hover:border-[#74c349]/50 transition-all duration-300 flex flex-col"
            >
              <div className="w-10 h-10 rounded-full bg-[#74c349]/15 flex items-center justify-center mb-6">
                <div className="w-2.5 h-2.5 rounded-full bg-[#459621] shadow-[0_0_10px_rgba(116,195,73,0.55)]" />
              </div>
              <h3 className="text-[#0f291b] font-bold text-lg mb-3">
                {pillar.title}
              </h3>
              <p className="text-[#0f291b]/65 text-sm leading-relaxed flex-grow">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
