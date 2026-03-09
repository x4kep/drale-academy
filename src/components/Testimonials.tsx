"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Marija K.",
    achievement: "Finiširala prvi polumaraton",
    quote:
      "Godinu dana pre Draškovog treninga nisam mogla da pretrčim 2 kilometra. Nakon 16 nedelja programa završila sam polumaraton u Beogradu. Neverovatno šta može dobar trener da uradi!",
    race: "Beogradski polumaraton",
  },
  {
    name: "Stefan M.",
    achievement: "Maraton za 3:47",
    quote:
      "Online coaching putem TrainingPeaks je savršen za moj raspored. Draškov plan je uvek prilagođen — kada sam imao težak period na poslu, plan je bio fleksibilan. Rezultat: lični rekord na maratonu!",
    race: "Beogradski maraton",
  },
  {
    name: "Nikola P.",
    achievement: "Ironman finišer",
    quote:
      "Prešao sam put od kompletnog početnika u trčanju do Ironman finišera za manje od dve godine. Draškov pristup je stručan, motivišuć i realan — nema praznih obećanja, samo rezultati.",
    race: "Ironman Triatlon",
  },
  {
    name: "Ana T.",
    achievement: "BRC redovni trkač",
    quote:
      "Grupni treninzi u BRC-u su promenili moj odnos prema trčanju. Više nije naporno — postalo je zabavno i nezaobilazni deo moje sedmice. Zahvalna sam Drašku na strpljenju i energiji.",
    race: "Belgrade Running Club",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-8 h-px bg-[#f5e642]" />
            <span className="text-[#f5e642] text-xs uppercase tracking-widest font-medium">Trkačke priče</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
            Rezultati <span className="text-[#f5e642]">govore</span>
          </h2>
        </motion.div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-[#141414] border border-[#2a2a2a] p-8 relative overflow-hidden group hover:border-[#f5e642]/30 transition-colors"
            >
              {/* Background quote */}
              <Quote className="absolute top-4 right-4 w-16 h-16 text-[#1c1c1c] group-hover:text-[#f5e642]/10 transition-colors" />

              <div className="relative">
                <p className="text-gray-300 text-base leading-relaxed mb-6 italic">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-white font-bold text-sm">{t.name}</div>
                    <div className="text-[#f5e642] text-xs font-medium mt-0.5">{t.achievement}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-600 text-xs uppercase tracking-wide">{t.race}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
