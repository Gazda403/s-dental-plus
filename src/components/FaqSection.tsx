"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "Da li su stomatološki pregledi i konsultacije besplatni?",
    answer:
      "Da! U ordinaciji S Dental Plus u Zrenjaninu svi stomatološki pregledi i konsultacije su potpuno besplatni. Nakon detaljnog pregleda dobićete iskren savet, jasan plan terapije i informacije o cenama pre početka bilo kakvog rada.",
  },
  {
    question: "Plašim se bola kod stomatologa — kako izgledaju tretmani?",
    answer:
      "Naš pristup savremenoj stomatologiji zasniva se upravo na potpuno bezbolnom, brzom i efikasnom tretmanu. Redovni kontrolni pregledi takođe sprečavaju nastanak upala i bola kog se pacijenti najviše plaše.",
  },
  {
    question: "Kada je pravo vreme za prvu posetu deteta stomatologu?",
    answer:
      "Prvo vreme za posetu stomatologu je već po nicanju prvog mlečnog zuba. Od prvog iskustva zavisiće i dalja želja deteta za dolaskom — zato kroz strpljiv rad, razumevanje i tesnu saradnju sa roditeljima uspešno otklanjamo i najveće dečije strahove.",
  },
  {
    question: "Koje sve stomatološke usluge pružate u ordinaciji?",
    answer:
      "Na jednom mestu pružamo konzervativnu stomatologiju, specijalističku oralnu hirurgiju i implantologiju (dr Siniša Drndarski), stomatološku protetiku (keramičke krunice, mostovi, proteze), ortodonciju (pokretni i fiksni aparati), parodontologiju, estetsku stomatologiju, kao i dečiju i preventivnu stomatologiju.",
  },
  {
    question: "Kako pravilno održavati oralnu higijenu između kontrola?",
    answer:
      "Pored dobre četkice, pravilne tehnike i dovoljno dugog pranja zuba, preporučujemo svakodnevnu upotrebu konca, interdentalnih četkica i tečnosti za ispiranje usta, uz ograničen unos slatkiša i redovne preventivne kontrole — jer je uvek bolje sprečiti nego lečiti.",
  },
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="saveti" className="py-24 bg-[#0f291b] relative overflow-hidden">
      <div className="flex flex-col gap-1 w-full pb-16">
        <div className="w-full h-[1px] bg-[#74c349]/20" />
        <div className="w-full h-[1px] bg-[#74c349]/10" />
        <div className="w-full h-[1px] bg-[#74c349]/20" />
      </div>

      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[500px] bg-[#74c349]/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#74c349] uppercase tracking-widest text-[11px] font-bold mb-4"
          >
            SAVETI I ČESTA PITANJA
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white font-bold text-4xl md:text-5xl tracking-tight"
          >
            Rešavamo Vaše Nedoumice
          </motion.h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => {
            const isActive = activeIndex === index;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.08 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isActive
                    ? "bg-white/[0.06] border-[#74c349]/40 shadow-[0_8px_30px_rgba(116,195,73,0.08)]"
                    : "bg-transparent border-white/10 hover:border-white/20 hover:bg-white/[0.03]"
                }`}
              >
                <button
                  onClick={() => toggleAccordion(index)}
                  className="w-full flex items-center justify-between p-6 md:p-8 text-left outline-none"
                >
                  <span
                    className={`text-lg md:text-xl font-semibold pr-8 transition-colors duration-300 ${
                      isActive ? "text-[#74c349]" : "text-white"
                    }`}
                  >
                    {faq.question}
                  </span>
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isActive ? "bg-[#74c349]/15" : "bg-white/5"
                    }`}
                  >
                    <ChevronDown
                      size={20}
                      className={`transition-transform duration-400 ease-in-out ${
                        isActive ? "rotate-180 text-[#74c349]" : "text-white/60"
                      }`}
                    />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                    >
                      <div className="px-6 md:px-8 pb-8 text-white/70 text-base md:text-lg leading-relaxed">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
