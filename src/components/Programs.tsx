"use client";

import { motion } from "framer-motion";
import { Zap } from "lucide-react";

const programs = [
  {
    level: "01",
    difficulty: "Početnik",
    color: "text-green-400",
    title: "Počni da trčiš",
    target: "Apsolutni početnici, bez prethodnog iskustva",
    duration: "8–12 nedelja",
    features: [
      "Postepen uvod u trčanje",
      "Kombinacija hodanja i trčanja",
      "Fokus na tehniku i disanje",
      "Cilj: trčati 5km bez zaustavljanja",
    ],
  },
  {
    level: "02",
    difficulty: "5K / 10K",
    color: "text-blue-400",
    title: "Poboljšaj vreme",
    target: "Rekreativci koji žele lični rekord",
    duration: "8–10 nedelja",
    features: [
      "Intervalski treninzi i fartlek",
      "Razvoj brzine i snage",
      "Analiza tempa i srčane frekvencije",
      "Trkačka priprema i tapering",
    ],
  },
  {
    level: "03",
    difficulty: "Polumaraton",
    color: "text-yellow-400",
    title: "21.1 km do cilja",
    target: "Trkači koji žele prvi ili brži polumaraton",
    duration: "12–16 nedelja",
    features: [
      "Progresivno povećanje kilometraže",
      "Dugi sporiji trkovi nedeljom",
      "Specifični tempo treninzi",
      "Nutritivna i mentalna priprema",
    ],
  },
  {
    level: "04",
    difficulty: "Maraton",
    color: "text-orange-400",
    title: "42.195 km izazov",
    target: "Ambiciozni trkači sa maratonskim snovima",
    duration: "16–20 nedelja",
    features: [
      "Do 80+ km nedeljno u piku",
      "Maratonski tempo sesije",
      "Priprema za Beograd, Bokeški i druga takmičenja",
      "Mentalna čvrstina i strategija trke",
    ],
  },
  {
    level: "05",
    difficulty: "Ironman",
    color: "text-purple-400",
    title: "Triatlonski izazov",
    target: "Trkači koji ulaze u svet triatlona",
    duration: "20–30 nedelja",
    features: [
      "Integracija plivanja, bicikla i trčanja",
      "Ironman specifična priprema",
      "Upravljanje energijom i ishranom",
      "Iskustvo sa Bokeški maraton i Ironman događajima",
    ],
  },
  {
    level: "06",
    difficulty: "Sport Kids",
    color: "text-pink-400",
    title: "Mali veliki trkači",
    target: "Deca 6–14 godina",
    duration: "Kontinuirani program",
    features: [
      "Osnove atletike i koordinacije",
      "Igra kroz sport i pokret",
      "Fizička priprema za školu sporta",
      "Stručno i bezbedno vođstvo",
    ],
  },
];

export default function Programs() {
  return (
    <section id="programs" className="py-24 bg-[#141414]">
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
            <span className="text-[#f5e642] text-xs uppercase tracking-widest font-medium">Programi treninga</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
            Nađi <span className="text-[#f5e642]">svoj program</span>
          </h2>
          <p className="text-gray-500 mt-4 max-w-xl">
            Od prvog koraka do Ironman cilja — imamo program za svaki nivo i svaki cilj.
          </p>
        </motion.div>

        {/* Program cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((prog, i) => (
            <motion.div
              key={prog.level}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-[#0a0a0a] border border-[#2a2a2a] p-6 hover:border-[#f5e642]/30 transition-colors duration-300"
            >
              <div className="flex items-start justify-between mb-4">
                <span className="text-5xl font-black text-[#1c1c1c]">{prog.level}</span>
                <span className={`text-xs font-bold uppercase tracking-widest px-2 py-1 border ${prog.color} border-current bg-current/10`}>
                  {prog.difficulty}
                </span>
              </div>

              <h3 className="text-white font-black text-xl mb-1 uppercase tracking-tight">
                {prog.title}
              </h3>
              <p className="text-gray-600 text-xs mb-1">{prog.target}</p>
              <p className="text-[#f5e642] text-xs font-medium mb-4">⏱ {prog.duration}</p>

              <ul className="space-y-2 mb-6">
                {prog.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-gray-400 text-sm">
                    <Zap className="w-3 h-3 text-[#f5e642] mt-0.5 flex-shrink-0" fill="#f5e642" />
                    {f}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })}
                className="w-full border border-[#2a2a2a] text-gray-300 text-xs font-bold py-2.5 uppercase tracking-wide hover:border-[#f5e642] hover:text-[#f5e642] transition-colors"
              >
                Zainteresovan/a sam
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
