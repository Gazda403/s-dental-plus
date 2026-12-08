"use client";

import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export interface Testimonial {
  id: number;
  name: string;
  initials: string;
  role: string;
  content: string;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Milan Petrović",
    initials: "MP",
    role: "Oralna hirurgija · Dr Siniša Drndarski",
    content:
      "Imao sam ogroman strah od vađenja umnjaka, ali kod dr Siniše je sve prošlo brzo, mirno i potpuno bezbolno. Svaka preporuka za S Dental Plus!",
  },
  {
    id: 2,
    name: "Jelena Kovačević",
    initials: "JK",
    role: "Dečija stomatologija · Dr Vladislava Grozdanov",
    content:
      "Dr Vladislava ima neverovatno strpljenje sa decom. Naše dete sada bez imalo straha i sa osmehom dolazi na svaku redovnu kontrolu.",
  },
  {
    id: 3,
    name: "Nemanja Savić",
    initials: "NS",
    role: "Protetika i krunice",
    content:
      "Vrhunska posvećenost od besplatnog pregleda do krajnjeg rezultata. Krunice izgledaju potpuno prirodno, a ceo ambijent ordinacije je izuzetno prijatan.",
  },
  {
    id: 4,
    name: "Dragana Ilić",
    initials: "DI",
    role: "Konzervativna stomatologija",
    content:
      "Moderna oprema, besprekorna higijena i ljubaznost na najvišem nivou. Sve je detaljno objašnjeno pre intervencije i bez ikakvog bola.",
  },
  {
    id: 5,
    name: "Marko Đorđević",
    initials: "MĐ",
    role: "Implantologija",
    content:
      "Stručnost dr Drndarskog uliva maksimalno poverenje. Odličan odnos cene i kvaliteta, a oporavak nakon intervencije je bio brži nego što sam očekivao.",
  },
  {
    id: 6,
    name: "Ivana Nikolić",
    initials: "IN",
    role: "Ortodoncija i estetika",
    content:
      "Najpouzdanija ordinacija u Zrenjaninu! Redovno dolazim već godinama na kontrole i čišćenje — uvek tačni, pažljivi i profesionalni.",
  },
];

const loopedTestimonials = [...testimonials, ...testimonials];

const CARD_WIDTH = 400;
const CARD_GAP = 24;
const TRACK_WIDTH = (CARD_WIDTH + CARD_GAP) * testimonials.length;

const TestimonialCard: React.FC<{ t: Testimonial }> = ({ t }) => (
  <div
    className="flex-shrink-0 bg-white p-8 rounded-3xl shadow-[0_8px_30px_rgba(6,17,11,0.16)] hover:shadow-[0_12px_40px_rgba(116,195,73,0.22)] border border-[#0f291b]/10 hover:-translate-y-2 transition-all duration-300 cursor-grab active:cursor-grabbing relative overflow-hidden group"
    style={{ width: CARD_WIDTH }}
  >
    <div className="absolute inset-0 bg-gradient-to-br from-[#74c349]/0 to-[#74c349]/[0.06] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

    <div className="relative z-10">
      <div className="flex gap-1 mb-5">
        {[1, 2, 3, 4, 5].map((s) => (
          <Star key={s} size={17} className="fill-[#74c349] text-[#74c349]" />
        ))}
      </div>
      <p className="text-[#0f291b]/85 italic mb-8 leading-relaxed text-[15px] min-h-[96px]">
        &ldquo;{t.content}&rdquo;
      </p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-[#0f291b] text-[#74c349] font-bold text-sm flex items-center justify-center border-2 border-[#74c349]/35 flex-shrink-0">
          {t.initials}
        </div>
        <div>
          <h5 className="font-bold text-[#0f291b] text-sm tracking-wide">
            {t.name}
          </h5>
          <p className="text-[11px] text-[#459621] font-semibold tracking-wider uppercase mt-0.5">
            {t.role}
          </p>
        </div>
      </div>
    </div>
  </div>
);

export default function TestimonialsSection() {
  return (
    <section id="iskustva" className="py-24 bg-[#0f291b] overflow-hidden relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#74c349]/35 to-transparent" />
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#74c349]/8 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#74c349] uppercase tracking-widest text-[11px] font-bold mb-4"
          >
            ISKUSTVA PACIJENATA
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white font-bold text-4xl md:text-5xl lg:text-6xl tracking-tight"
          >
            Priče Koje Inspirišu
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-6 text-white/65 text-lg max-w-2xl mx-auto"
          >
            Poverenje naših pacijenata iz Zrenjanina i okoline naša je najveća preporuka. Vaš zdrav osmeh nas pokreće svakog dana.
          </motion.p>
        </div>
      </div>

      <div className="relative w-full py-4">
        <div className="absolute left-0 top-0 h-full w-24 md:w-32 bg-gradient-to-r from-[#0f291b] to-transparent z-20 pointer-events-none" />
        <div className="absolute right-0 top-0 h-full w-24 md:w-32 bg-gradient-to-l from-[#0f291b] to-transparent z-20 pointer-events-none" />

        <motion.div
          className="flex"
          style={{ gap: CARD_GAP, paddingLeft: CARD_GAP, paddingRight: CARD_GAP }}
          animate={{ x: [`0px`, `-${TRACK_WIDTH}px`] }}
          transition={{
            ease: "linear",
            duration: 32,
            repeat: Infinity,
          }}
          drag="x"
          dragConstraints={{ left: -TRACK_WIDTH, right: 0 }}
        >
          {loopedTestimonials.map((t, i) => (
            <TestimonialCard key={`${t.id}-${i}`} t={t} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
