import React from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import Footer from "@/components/Footer";

const SERVICE_CATEGORIES = [
  {
    title: "Pregled i Konsultacije",
    highlight: "BESPLATNO (0 RSD)",
    description:
      "Detaljan stomatološki pregled, razgovor sa lekarom, procena stanja zuba i izrada individualnog plana terapije bez ikakvih obaveza.",
    items: [
      "Prvi stomatološki pregled",
      "Specijalističke konsultacije iz oralne hirurgije",
      "Savetovanje o oralnoj higijeni i prevenciji",
    ],
  },
  {
    title: "Konzervativna Stomatologija",
    highlight: "Pristupačne cene",
    description:
      "Bezbolna popravka i restauracija zuba oštećenih karijesom ili prelomom uz upotrebu vrhunskih kompozitnih materijala.",
    items: [
      "Jednopovršinski i višepovršinski kompozitni ispuni",
      "Lečenje kanala korena zuba (endodoncija)",
      "Profilaktične mere i poliranje zuba",
    ],
  },
  {
    title: "Oralna Hirurgija i Implantologija",
    highlight: "Dr Siniša Drndarski",
    description:
      "Specijalistički hirurški zahvati i ugradnja implantata sa akcentom na potpuno bezbolan rad i brz oporavak.",
    items: [
      "Komplikovana vađenja zuba i zaostalih korenova",
      "Hirurško uklanjanje cista i granuloma",
      "Ugradnja zubnih implantata i priprema za protetiku",
    ],
  },
  {
    title: "Stomatološka Protetika",
    highlight: "Krunice, mostovi, proteze",
    description:
      "Funkcionalna i estetska nadoknada jednog ili više nedostajućih zuba u skladu sa vašim licem i zagrižajem.",
    items: [
      "Keramičke i bezmetalne krunice",
      "Zubni mostovi",
      "Totalne i parcijalne proteze",
    ],
  },
  {
    title: "Ortodoncija i Parodontologija",
    highlight: "Za decu i odrasle",
    description:
      "Ispravljanje nepravilnog položaja zuba i vilica, kao i lečenje oboljenja desni i potpornog aparata zuba.",
    items: [
      "Fiksni i pokretni ortodontski aparati",
      "Terapija parodontopatije i očuvanje stabilnosti zuba",
      "Uklanjanje zubnog kamenca i mekih naslaga",
    ],
  },
  {
    title: "Dečija i Preventivna Stomatologija",
    highlight: "Od prvog mlečnog zuba",
    description:
      "Strpljiv, topao pristup najmlađim pacijentima uz edukaciju roditelja kako bi odlazak zubaru postao lepa navika.",
    items: [
      "Prva poseta i upoznavanje bez straha",
      "Zalivanje fisura i fluorizacija zuba",
      "Sanacija karijesa mlečnih i stalnih zuba",
    ],
  },
];

export default function CenovnikPage() {
  return (
    <div className="min-h-screen bg-[#091810] text-white flex flex-col">
      <header className="relative z-20 flex items-center justify-between px-6 md:px-14 lg:px-20 py-7 border-b border-white/10">
        <Link href="/">
          <Logo />
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/galerija"
            className="hidden sm:inline-block text-white/70 hover:text-[#74c349] text-xs font-semibold uppercase tracking-widest transition-colors"
          >
            Galerija
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 hover:border-[#74c349] text-white hover:text-[#74c349] text-xs font-semibold uppercase tracking-wider transition-all"
          >
            <ArrowLeft size={14} />
            Početna
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-16 md:py-20">
        <div className="text-center mb-14">
          <p className="text-[#74c349] uppercase tracking-widest text-[11px] font-bold mb-3">
            TRANSPARENTAN PRISTUP · S DENTAL PLUS
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-5">
            Usluge i <span className="text-[#74c349]">Cenovnik</span>
          </h1>
          <p className="text-white/65 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            U ordinaciji S Dental Plus dobijate vrhunsku uslugu i najkvalitetnije materijale po pristupačnim cenama. Svaki tretman započinjemo{" "}
            <span className="text-[#74c349] font-semibold">besplatnim pregledom i konsultacijama</span>{" "}
            kako biste unapred znali tačan plan i cenu terapije.
          </p>
        </div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {SERVICE_CATEGORIES.map((cat) => (
            <div
              key={cat.title}
              className="rounded-3xl bg-white/[0.04] border border-white/10 hover:border-[#74c349]/45 p-7 flex flex-col justify-between transition-colors"
            >
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-[#74c349]/15 text-[#74c349] text-[11px] font-bold uppercase tracking-wider mb-4">
                  {cat.highlight}
                </span>
                <h2 className="text-xl font-bold text-white mb-3">{cat.title}</h2>
                <p className="text-white/65 text-sm leading-relaxed mb-5">
                  {cat.description}
                </p>
                <ul className="space-y-2.5 mb-6">
                  {cat.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-white/80">
                      <CheckCircle2 size={16} className="text-[#74c349] flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/#kontakt"
                className="inline-flex items-center justify-center rounded-xl bg-white/5 hover:bg-[#74c349] text-white hover:text-[#06110b] text-xs font-bold uppercase tracking-wider py-3 px-4 transition-colors"
              >
                Zakažite besplatnu procenu
              </Link>
            </div>
          ))}
        </div>

        {/* Direct phone CTA */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0f291b] to-[#153825] border border-[#74c349]/35 p-8 md:p-10 flex flex-col lg:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold text-white mb-2">
              Želite tačnu procenu za vaš slučaj?
            </h3>
            <p className="text-white/65 text-sm md:text-base">
              Pozovite nas direktno radnim danima od 09–13h i 14–20h ili zakažite besplatan pregled.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+381652105577"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#74c349] text-[#06110b] font-bold text-xs uppercase tracking-wider hover:scale-105 transition-transform"
            >
              <Phone size={15} />
              +381 65 210 5577
            </a>
            <a
              href="tel:+381638042955"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-white/25 text-white hover:border-[#74c349] hover:text-[#74c349] font-bold text-xs uppercase tracking-wider transition-colors"
            >
              <Phone size={15} />
              +381 63 804 2955
            </a>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
