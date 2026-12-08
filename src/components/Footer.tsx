import React from "react";
import Link from "next/link";
import { Phone, MapPin, Clock, Mail } from "lucide-react";

const InstagramIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg
    viewBox="0 0 24 24"
    width="18"
    height="18"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

export default function Footer() {
  return (
    <>
      <footer className="bg-[#06110b] pt-20 pb-28 md:pb-12 border-t border-white/10 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
            {/* Column 1: Logo & Tagline */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white tracking-tight">
                <span className="text-[#74c349]">S</span> Dental{" "}
                <span className="text-[#74c349]">Plus</span>
              </h3>
              <p className="text-white/60 text-sm leading-relaxed max-w-xs">
                Specijalistička stomatološka ordinacija u Zrenjaninu. Bezbolni tretmani, savremena oprema i besplatni pregledi za pacijente svih uzrasta.
              </p>
              <div className="flex space-x-3">
                <a
                  href="https://www.instagram.com/s.dental.clinic.drndarski/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram S Dental Clinic Drndarski"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/65 hover:bg-[#74c349] hover:text-[#06110b] transition-colors duration-300"
                >
                  <InstagramIcon />
                </a>
                <a
                  href="https://www.facebook.com/sdentalplus/?locale=sr_RS"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook S Dental Plus"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/65 hover:bg-[#74c349] hover:text-[#06110b] transition-colors duration-300"
                >
                  <FacebookIcon />
                </a>
                <a
                  href="mailto:kontakt@sdentalplus.rs"
                  aria-label="Email S Dental Plus"
                  className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white/65 hover:bg-[#74c349] hover:text-[#06110b] transition-colors duration-300"
                >
                  <Mail size={18} />
                </a>
              </div>
            </div>

            {/* Column 2: Radno Vreme */}
            <div className="space-y-6">
              <h4 className="text-white font-semibold tracking-wide uppercase text-sm">
                Radno Vreme
              </h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li className="flex items-start gap-3">
                  <Clock size={18} className="text-[#74c349] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium mb-1">Ponedeljak – Petak</p>
                    <p>09:00 – 13:00h</p>
                    <p>14:00 – 20:00h</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={18} className="text-[#74c349] flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-white font-medium mb-1">Subota i Nedelja</p>
                    <p>Zatvoreno</p>
                  </div>
                </li>
                <li>
                  <span className="inline-block px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-[#74c349] mt-1">
                    Dvokratno radno vreme
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 3: Kontakt i Lokacija */}
            <div className="space-y-6">
              <h4 className="text-white font-semibold tracking-wide uppercase text-sm">
                Kontakt i Lokacija
              </h4>
              <ul className="space-y-4 text-sm text-white/60">
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="text-[#74c349] flex-shrink-0 mt-0.5" />
                  <p>
                    Jug Bogdana 14
                    <br />
                    23000 Zrenjanin, Srbija
                  </p>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={18} className="text-[#74c349] flex-shrink-0 mt-0.5" />
                  <div className="space-y-1.5">
                    <a
                      href="tel:+381652105577"
                      className="block hover:text-[#74c349] transition-colors"
                    >
                      Dr Vladislava Grozdanov: +381 65 210 5577
                    </a>
                    <a
                      href="tel:+381638042955"
                      className="block hover:text-[#74c349] transition-colors"
                    >
                      Dr Siniša Drndarski: +381 63 804 2955
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail size={18} className="text-[#74c349] flex-shrink-0 mt-0.5" />
                  <a
                    href="mailto:kontakt@sdentalplus.rs"
                    className="hover:text-[#74c349] transition-colors"
                  >
                    kontakt@sdentalplus.rs
                  </a>
                </li>
              </ul>
            </div>

            {/* Column 4: Brzi linkovi */}
            <div className="space-y-6">
              <h4 className="text-white font-semibold tracking-wide uppercase text-sm">
                Brzi Linkovi
              </h4>
              <ul className="space-y-3 text-sm text-white/60">
                <li>
                  <Link href="/#usluge" className="hover:text-[#74c349] transition-colors duration-200">
                    Naše Usluge
                  </Link>
                </li>
                <li>
                  <Link href="/#o-nama" className="hover:text-[#74c349] transition-colors duration-200">
                    O Nama i Tim
                  </Link>
                </li>
                <li>
                  <Link href="/cenovnik" className="hover:text-[#74c349] transition-colors duration-200">
                    Cenovnik i Pregledi
                  </Link>
                </li>
                <li>
                  <Link href="/galerija" className="hover:text-[#74c349] transition-colors duration-200">
                    Galerija Ordinacije
                  </Link>
                </li>
                <li>
                  <Link href="/#saveti" className="hover:text-[#74c349] transition-colors duration-200">
                    Saveti za Oralno Zdravlje
                  </Link>
                </li>
                <li>
                  <Link href="/#kontakt" className="hover:text-[#74c349] transition-colors duration-200">
                    Zakazivanje Termina
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between text-xs text-white/40 gap-2">
            <p>
              &copy; {new Date().getFullYear()} Stomatološka ordinacija &ldquo;S Dental Plus&rdquo; Zrenjanin. Sva prava zadržana.
            </p>
            <p>S Dental Clinic Drndarski · Jug Bogdana 14, Zrenjanin</p>
          </div>
        </div>
      </footer>

      {/* MOBILE STICKY CTA BAR */}
      <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden pb-safe">
        <div className="bg-[#06110b]/90 backdrop-blur-xl border-t border-white/10 px-4 py-3.5 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]">
          <a
            href="tel:+381652105577"
            className="w-full flex items-center justify-center gap-3 bg-gradient-to-r from-[#74c349] to-[#9ae06c] text-[#06110b] font-bold text-xs tracking-wider uppercase py-3.5 px-6 rounded-xl shadow-[0_0_20px_rgba(116,195,73,0.3)] transition-all active:scale-[0.98]"
          >
            <Phone size={16} className="fill-[#06110b] text-[#06110b]" />
            <span>Pozovite za Besplatan Pregled</span>
          </a>
        </div>
      </div>
    </>
  );
}
