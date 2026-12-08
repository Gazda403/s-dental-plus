"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Phone, MapPin, Clock, Mail, Send, CheckCircle2, ExternalLink } from "lucide-react";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState("Besplatan pregled i konsultacije");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Zakazivanje termina – ${service}`);
    const body = encodeURIComponent(
      `Ime i prezime: ${name}\nKontakt (telefon / e-mail): ${contact}\nUsluga: ${service}\n\nPoruka:\n${message}`
    );
    window.location.href = `mailto:kontakt@sdentalplus.rs?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  return (
    <section
      id="kontakt"
      className="relative py-24 overflow-hidden"
      style={{
        background: "linear-gradient(180deg, #0f291b 0%, #091810 100%)",
      }}
    >
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#74c349]/35 to-transparent" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[350px] bg-[#74c349]/[0.06] blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-[#74c349] uppercase tracking-widest text-[11px] font-bold mb-4"
          >
            KONTAKT I ZAKAZIVANJE
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-white font-bold text-4xl md:text-5xl tracking-tight"
          >
            Zakažite Vaš Termin
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-4 text-white/65 text-base md:text-lg max-w-2xl mx-auto"
          >
            Pregledi i konsultacije su besplatni. Pozovite nas direktno, posetite u Zrenjaninu ili nam pošaljite poruku putem forme.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left column: Clinic info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6 bg-white/[0.04] border border-white/10 rounded-3xl p-8 backdrop-blur-md"
          >
            <div className="space-y-6">
              <div>
                <h3 className="text-white font-bold text-xl mb-1">
                  Stomatološka ordinacija &ldquo;S Dental Plus&rdquo;
                </h3>
                <p className="text-white/55 text-sm">
                  Specijalistička ordinacija · S Dental Clinic Drndarski
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#74c349]/15 text-[#74c349] flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Adresa</p>
                    <p className="text-white/65 text-sm mt-0.5">
                      Jug Bogdana 14, 23000 Zrenjanin, Srbija
                    </p>
                    <a
                      href="https://www.google.com/maps/search/?api=1&query=Jug+Bogdana+14,+23000+Zrenjanin,+Serbia"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#74c349] hover:underline text-xs font-semibold mt-1.5"
                    >
                      Otvori u Google Mapama <ExternalLink size={12} />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#74c349]/15 text-[#74c349] flex items-center justify-center flex-shrink-0">
                    <Phone size={18} />
                  </div>
                  <div className="space-y-2">
                    <p className="text-white font-semibold text-sm">Telefoni za zakazivanje</p>
                    <div className="text-sm text-white/75">
                      <span className="text-white/50 block text-xs">Dr Vladislava Grozdanov</span>
                      <a href="tel:+381652105577" className="hover:text-[#74c349] font-semibold transition-colors">
                        +381 65 210 5577
                      </a>
                    </div>
                    <div className="text-sm text-white/75">
                      <span className="text-white/50 block text-xs">Dr Siniša Drndarski</span>
                      <a href="tel:+381638042955" className="hover:text-[#74c349] font-semibold transition-colors">
                        +381 63 804 2955
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#74c349]/15 text-[#74c349] flex items-center justify-center flex-shrink-0">
                    <Clock size={18} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">Radno vreme</p>
                    <p className="text-white/70 text-sm mt-0.5">
                      Ponedeljak – Petak: <span className="text-white font-medium">09:00 – 13:00</span> i{" "}
                      <span className="text-white font-medium">14:00 – 20:00</span>
                    </p>
                    <p className="text-white/45 text-xs mt-1">Dvokratno radno vreme · Subota i nedelja zatvoreno</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#74c349]/15 text-[#74c349] flex items-center justify-center flex-shrink-0">
                    <Mail size={18} />
                  </div>
                  <div>
                    <p className="text-white font-semibold text-sm">E-mail</p>
                    <a
                      href="mailto:kontakt@sdentalplus.rs"
                      className="text-white/70 hover:text-[#74c349] text-sm transition-colors"
                    >
                      kontakt@sdentalplus.rs
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex flex-wrap gap-3">
              <a
                href="https://www.instagram.com/s.dental.clinic.drndarski/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white/5 hover:bg-[#74c349] text-white/80 hover:text-[#06110b] text-xs font-semibold tracking-wider uppercase transition-all"
              >
                Instagram
              </a>
              <a
                href="https://www.facebook.com/sdentalplus/?locale=sr_RS"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-full bg-white/5 hover:bg-[#74c349] text-white/80 hover:text-[#06110b] text-xs font-semibold tracking-wider uppercase transition-all"
              >
                Facebook
              </a>
            </div>
          </motion.div>

          {/* Right column: Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 bg-white/[0.04] border border-white/10 rounded-3xl p-8 md:p-10 backdrop-blur-md"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-[#74c349]/15 text-[#74c349] flex items-center justify-center mb-5">
                  <CheckCircle2 size={34} />
                </div>
                <h3 className="text-white font-bold text-2xl mb-3">
                  Poruka je pripremljena!
                </h3>
                <p className="text-white/65 max-w-md mb-6 text-sm leading-relaxed">
                  Vaš e-mail klijent bi trebalo da se otvori sa popunjenim podacima za{" "}
                  <span className="text-[#74c349]">kontakt@sdentalplus.rs</span>. Za najbrže zakazivanje možete nas i direktno pozvati.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-full border border-[#74c349]/45 text-[#74c349] hover:bg-[#74c349] hover:text-[#06110b] text-xs font-bold uppercase tracking-wider transition-all"
                >
                  Pošalji novu poruku
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                      Ime i prezime
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Vaše ime"
                      className="w-full rounded-xl bg-white/[0.05] border border-white/12 px-4 py-3.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#74c349] transition-colors"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-info" className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                      Telefon ili e-mail
                    </label>
                    <input
                      id="contact-info"
                      type="text"
                      required
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      placeholder="+381 6X ... ili e-mail"
                      className="w-full rounded-xl bg-white/[0.05] border border-white/12 px-4 py-3.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#74c349] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-service" className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                    Usluga / Razlog posete
                  </label>
                  <select
                    id="contact-service"
                    value={service}
                    onChange={(e) => setService(e.target.value)}
                    className="w-full rounded-xl bg-[#0b1e14] border border-white/12 px-4 py-3.5 text-white text-sm focus:outline-none focus:border-[#74c349] transition-colors"
                  >
                    <option value="Besplatan pregled i konsultacije">Besplatan pregled i konsultacije</option>
                    <option value="Konzervativna stomatologija">Konzervativna stomatologija</option>
                    <option value="Oralna hirurgija i implantologija">Oralna hirurgija i implantologija</option>
                    <option value="Stomatološka protetika">Stomatološka protetika</option>
                    <option value="Ortodoncija">Ortodoncija</option>
                    <option value="Parodontologija">Parodontologija</option>
                    <option value="Dečija i preventivna stomatologija">Dečija i preventivna stomatologija</option>
                    <option value="Estetska stomatologija i beljenje zuba">Estetska stomatologija i beljenje zuba</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                    Poruka i željeni termin
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Napišite koji dan i deo dana Vam najviše odgovara (prepodne 09–13h ili popodne 14–20h)..."
                    className="w-full rounded-xl bg-white/[0.05] border border-white/12 px-4 py-3.5 text-white placeholder:text-white/30 text-sm focus:outline-none focus:border-[#74c349] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-bold text-xs tracking-widest uppercase bg-gradient-to-r from-[#74c349] to-[#9ae06c] text-[#06110b] hover:scale-[1.02] active:scale-[0.98] transition-transform shadow-[0_0_25px_rgba(116,195,73,0.3)]"
                >
                  <Send size={15} />
                  Pošalji upit za termin
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
