"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Instagram, Send, CheckCircle, AlertCircle } from "lucide-react";

const services = [
  "Individualni trening",
  "Online coaching (TrainingPeaks)",
  "Grupni trening / BRC",
  "Analiza tehnike trčanja",
  "Sport za decu",
  "Ostalo",
];

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = (data: FormData) => {
    const errs: Record<string, string> = {};
    if (!data.get("name")) errs.name = "Ime je obavezno";
    const email = data.get("email") as string;
    if (!email) errs.email = "Email je obavezan";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = "Neispravan email format";
    const msg = data.get("message") as string;
    if (!msg || msg.length < 10) errs.message = "Poruka mora imati najmanje 10 karaktera";
    if (!data.get("service")) errs.service = "Izaberite uslugu";
    if (!data.get("consent")) errs.consent = "Morate prihvatiti uslove";
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);

    // Honeypot check
    if (formData.get("website")) return;

    const errs = validate(formData);
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setStatus("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          service: formData.get("service"),
          message: formData.get("message"),
        }),
      });

      if (res.ok) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-px bg-[#f5e642]" />
              <span className="text-[#f5e642] text-xs uppercase tracking-widest font-medium">Kontakt</span>
            </div>

            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight mb-6 leading-tight">
              Spreman/a si. <br />
              <span className="text-[#f5e642]">Hajde da trčimo.</span>
            </h2>

            <p className="text-gray-400 text-base leading-relaxed mb-8">
              Pošalji poruku i razgovaraćemo o tvojim ciljevima. Odgovaram u roku od 48 sati.
              Prva konsultacija je besplatna.
            </p>

            <a
              href="https://www.instagram.com/drale.running.academy/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Pratite DRA na Instagramu"
              className="flex items-center gap-3 text-gray-300 hover:text-[#f5e642] transition-colors group"
            >
              <div className="w-10 h-10 bg-[#141414] border border-[#2a2a2a] group-hover:border-[#f5e642] flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </div>
              <div>
                <div className="text-sm font-medium">@drale.running.academy</div>
                <div className="text-xs text-gray-600">Pratite nas na Instagramu</div>
              </div>
            </a>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {status === "success" ? (
              <div className="bg-[#141414] border border-green-500/30 p-8 text-center">
                <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                <h3 className="text-white font-bold text-xl mb-2">Poruka poslata!</h3>
                <p className="text-gray-400">
                  Hvala! Javiću ti se u roku od 48 sati. ⚡️
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {/* Honeypot */}
                <input type="text" name="website" className="hidden" tabIndex={-1} aria-hidden="true" />

                {/* Name */}
                <div>
                  <label className="block text-xs text-gray-400 uppercase tracking-wide mb-1.5" htmlFor="name">
                    Ime i prezime *
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    className={`w-full bg-[#141414] border ${errors.name ? "border-red-500" : "border-[#2a2a2a]"} text-white px-4 py-3 text-sm focus:outline-none focus:border-[#f5e642] transition-colors placeholder:text-gray-700`}
                    placeholder="Marija Petrović"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                </div>

                {/* Email + Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wide mb-1.5" htmlFor="email">
                      Email *
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      className={`w-full bg-[#141414] border ${errors.email ? "border-red-500" : "border-[#2a2a2a]"} text-white px-4 py-3 text-sm focus:outline-none focus:border-[#f5e642] transition-colors placeholder:text-gray-700`}
                      placeholder="email@primer.com"
                    />
                    {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-xs text-gray-400 uppercase tracking-wide mb-1.5" htmlFor="phone">
                      Telefon
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      className="w-full bg-[#141414] border border-[#2a2a2a] text-white px-4 py-3 text-sm focus:outline-none focus:border-[#f5e642] transition-colors placeholder:text-gray-700"
                      placeholder="+381 60 123 4567"
                    />
                  </div>
                </div>

                {/* Service */}
                <div>
                  <label className="block text-xs text-gray-400 uppercase tracking-wide mb-1.5" htmlFor="service">
                    Usluga koja me zanima *
                  </label>
                  <select
                    id="service"
                    name="service"
                    className={`w-full bg-[#141414] border ${errors.service ? "border-red-500" : "border-[#2a2a2a]"} text-white px-4 py-3 text-sm focus:outline-none focus:border-[#f5e642] transition-colors appearance-none`}
                  >
                    <option value="">Izaberite uslugu...</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service}</p>}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs text-gray-400 uppercase tracking-wide mb-1.5" htmlFor="message">
                    Poruka *
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    className={`w-full bg-[#141414] border ${errors.message ? "border-red-500" : "border-[#2a2a2a]"} text-white px-4 py-3 text-sm focus:outline-none focus:border-[#f5e642] transition-colors resize-none placeholder:text-gray-700`}
                    placeholder="Recite mi nešto o sebi i vašim ciljevima..."
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message}</p>}
                </div>

                {/* GDPR consent */}
                <div>
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      name="consent"
                      className="mt-0.5 accent-[#f5e642]"
                    />
                    <span className="text-xs text-gray-500 leading-relaxed">
                      Saglasan/na sam da se moji podaci koriste isključivo u svrhu odgovaranja na upit, u skladu sa zakonima o zaštiti podataka. *
                    </span>
                  </label>
                  {errors.consent && <p className="text-red-400 text-xs mt-1">{errors.consent}</p>}
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="w-full bg-[#f5e642] text-black font-bold py-4 text-sm uppercase tracking-widest hover:bg-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {status === "loading" ? (
                    "Slanje..."
                  ) : (
                    <>
                      Pošalji poruku
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>

                {status === "error" && (
                  <div className="flex items-center gap-2 text-red-400 text-sm border border-red-500/30 p-3 bg-red-500/5">
                    <AlertCircle className="w-4 h-4 flex-shrink-0" />
                    Greška pri slanju. Kontaktirajte nas direktno:{" "}
                    <a href="mailto:drale.running@gmail.com" className="underline hover:text-[#f5e642]">
                      drale.running@gmail.com
                    </a>
                  </div>
                )}
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
