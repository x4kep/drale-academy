"use client";

import { motion } from "framer-motion";
import { Zap, ChevronDown } from "lucide-react";

export default function Hero() {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0a0a0a]">
      {/* Animated background grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(#f5e642 1px, transparent 1px), linear-gradient(90deg, #f5e642 1px, transparent 1px)`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Glow orb */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-[#f5e642]/5 blur-[100px] pointer-events-none" />

      {/* Diagonal accent line */}
      <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-transparent via-[#f5e642]/20 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 border border-[#f5e642]/30 bg-[#f5e642]/5 px-4 py-2 mb-8 text-sm text-[#f5e642] font-medium tracking-widest uppercase"
        >
          <Zap className="w-3.5 h-3.5" fill="#f5e642" />
          Sports & Fitness Instruction · Srbija
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tight leading-none mb-6 uppercase"
        >
          <span className="text-white block">Postani trkač.</span>
          <span className="text-[#f5e642] block">Postani bolji.</span>
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          Trener trčanja za trkače svih nivoa ⚡️ Individualni, grupni i online treninzi.
          Od prvog koraka do cilja maratona.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={() => scrollTo("#contact")}
            className="w-full sm:w-auto bg-[#f5e642] text-black font-bold px-8 py-4 text-sm uppercase tracking-widest hover:bg-white transition-colors duration-200"
          >
            Zakaži konsultaciju
          </button>
          <button
            onClick={() => scrollTo("#services")}
            className="w-full sm:w-auto border border-[#2a2a2a] text-white font-medium px-8 py-4 text-sm uppercase tracking-widest hover:border-[#f5e642] hover:text-[#f5e642] transition-colors duration-200"
          >
            Pogledaj usluge
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-16 grid grid-cols-3 gap-4 sm:gap-8 max-w-lg mx-auto border-t border-[#2a2a2a] pt-8"
        >
          {[
            { value: "8+", label: "Godina iskustva" },
            { value: "200+", label: "Trkača" },
            { value: "50+", label: "Trkačkih priča" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl sm:text-3xl font-black text-[#f5e642]">{stat.value}</div>
              <div className="text-xs text-gray-500 mt-1 uppercase tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        onClick={() => scrollTo("#about")}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-600 hover:text-[#f5e642] transition-colors animate-bounce"
        aria-label="Scroll down"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.button>
    </section>
  );
}
