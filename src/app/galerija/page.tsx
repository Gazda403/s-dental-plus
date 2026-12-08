"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, X, ZoomIn } from "lucide-react";
import Logo from "@/components/Logo";
import Footer from "@/components/Footer";

const GALLERY_PHOTOS = [
  { id: "01", src: "/images/clinic/01.jpg", title: "Glavna stomatološka ordinacija", category: "Ordinacija" },
  { id: "09", src: "/images/clinic/09.jpg", title: "Savremena stomatološka stolica i radni prostor", category: "Ordinacija" },
  { id: "14", src: "/images/clinic/14.jpg", title: "Ergonomska oprema za bezbolne tretmane", category: "Oprema" },
  { id: "08", src: "/images/clinic/08.jpg", title: "Prostor za hirurške i terapijske zahvate", category: "Ordinacija" },
  { id: "02", src: "/images/clinic/02.jpg", title: "Ulaz u ordinaciju S Dental Plus", category: "Enterijer" },
  { id: "03", src: "/images/clinic/03.jpg", title: "Čekaonica i prijemni deo", category: "Enterijer" },
  { id: "04", src: "/images/clinic/04.jpg", title: "Prijatan kutak za pacijente", category: "Enterijer" },
  { id: "05", src: "/images/clinic/05.jpg", title: "Prepoznatljiv S Dental Plus znak", category: "Enterijer" },
  { id: "12", src: "/images/clinic/12.jpg", title: "Konsultacioni sto za planiranje terapije", category: "Enterijer" },
  { id: "15", src: "/images/clinic/15.jpg", title: "Detalj savremene ordinacije", category: "Oprema" },
  { id: "11", src: "/images/clinic/11.jpg", title: "Sterilizacija i higijenski standardi", category: "Oprema" },
  { id: "10", src: "/images/clinic/10.jpg", title: "Priprema instrumenata i higijena", category: "Oprema" },
  { id: "07", src: "/images/clinic/07.jpg", title: "Osvetljenje i enterijer ordinacije", category: "Ordinacija" },
  { id: "13", src: "/images/clinic/13.jpg", title: "Radna zona stomatologa", category: "Ordinacija" },
  { id: "06", src: "/images/clinic/06.jpg", title: "Detalji prostora S Dental Plus", category: "Enterijer" },
];

const CATEGORIES = ["Sve", "Ordinacija", "Oprema", "Enterijer"] as const;

export default function GalerijaPage() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("Sve");
  const [lightboxPhoto, setLightboxPhoto] = useState<(typeof GALLERY_PHOTOS)[0] | null>(null);

  const filtered =
    selectedCategory === "Sve"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === selectedCategory);

  return (
    <div className="min-h-screen bg-white text-[#0f291b] flex flex-col">
      <header className="relative z-20 flex items-center justify-between px-6 md:px-14 lg:px-20 py-7 border-b border-[#0f291b]/10 bg-white">
        <Link href="/">
          <Logo variant="light" />
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/cenovnik"
            className="hidden sm:inline-block text-[#0f291b]/70 hover:text-[#459621] text-xs font-bold uppercase tracking-widest transition-colors"
          >
            Cenovnik
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#0f291b]/15 hover:border-[#459621] text-[#0f291b] hover:text-[#459621] text-xs font-bold uppercase tracking-wider transition-all"
          >
            <ArrowLeft size={14} />
            Početna
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-16 md:py-20">
        <div className="text-center mb-12">
          <p className="text-[#459621] uppercase tracking-widest text-[11px] font-bold mb-3">
            AMBIJENT ORDINACIJE · ZRENJANIN
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black tracking-tight mb-4 text-[#0f291b]">
            Galerija <span className="text-[#459621]">S Dental Plus</span>
          </h1>
          <p className="text-[#0f291b]/65 max-w-2xl mx-auto text-base md:text-lg leading-relaxed">
            Moderan koncept ordinacije prati najsavremenije materijale i tehnike našeg rada. U prijatnom i udobnom ambijentu u ulici Jug Bogdana 14 osećaćete se kao kod svoje kuće.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all ${
                selectedCategory === cat
                  ? "bg-[#459621] text-white shadow-[0_6px_20px_rgba(69,150,33,0.28)]"
                  : "bg-[#f4faef] text-[#0f291b]/75 hover:bg-[#e5f4dc] border border-[#0f291b]/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-[#0f291b]/10 bg-[#f8fcf6] shadow-[0_8px_28px_rgba(15,41,27,0.08)] text-left focus:outline-none focus:ring-2 focus:ring-[#459621]"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06110b]/80 via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-white/90 text-[#0f291b] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                <ZoomIn size={16} />
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#9ae06c] mb-1">
                  {photo.category}
                </span>
                <p className="text-white font-semibold text-sm">{photo.title}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16 rounded-3xl bg-[#f4faef] border border-[#74c349]/35 p-8 md:p-10 text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-[#0f291b] mb-3">
            Posetite nas lično u Zrenjaninu
          </h2>
          <p className="text-[#0f291b]/70 max-w-xl mx-auto mb-6 text-sm md:text-base">
            Stomatološki pregledi i konsultacije su besplatni. Zakažite svoj termin pozivom ili putem kontakt forme.
          </p>
          <Link
            href="/#kontakt"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#459621] to-[#74c349] text-white font-bold text-xs uppercase tracking-widest hover:scale-105 transition-transform shadow-[0_8px_24px_rgba(69,150,33,0.28)]"
          >
            Zakažite besplatan pregled
          </Link>
        </div>
      </main>

      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden border border-white/20 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Zatvori prikaz"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/90 text-[#0f291b] hover:text-[#459621] flex items-center justify-center transition-colors shadow-md"
            >
              <X size={20} />
            </button>
            <div className="relative aspect-[4/3] w-full bg-[#091810]">
              <Image
                src={lightboxPhoto.src}
                alt={lightboxPhoto.title}
                fill
                className="object-contain"
              />
            </div>
            <div className="p-5 border-t border-[#0f291b]/10 flex items-center justify-between bg-white">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#459621]">
                  {lightboxPhoto.category}
                </span>
                <p className="text-[#0f291b] font-semibold">{lightboxPhoto.title}</p>
              </div>
              <span className="text-[#0f291b]/50 text-xs">S Dental Plus · Zrenjanin</span>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
