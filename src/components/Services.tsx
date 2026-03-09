"use client";

import { motion } from "framer-motion";
import { User, Globe, Users, Crosshair, Baby, ArrowUpRight } from "lucide-react";

const services = [
  {
    icon: User,
    title: "Individualni trening",
    description:
      "Personalizovan plan treninga prilagođen tvojim ciljevima, tempu i rasporedu. Redovne analize i korekcije napretka.",
    cta: "Zakaži",
    href: "#contact",
    external: false,
  },
  {
    icon: Globe,
    title: "Online coaching",
    description:
      "Strukturirani planovi treninga putem TrainingPeaks platforme. Idealno za trkače koji žele profesionalno vođenje bez lokacijskih ograničenja.",
    cta: "TrainingPeaks",
    href: "https://www.trainingpeaks.com",
    external: true,
  },
  {
    icon: Users,
    title: "Grupni trening / BRC",
    description:
      "Grupne sesije u okviru Belgrade Running Club-a. Treninzi na stazi, tempi trčanje, intervalsi i dugi sporiji trkovi.",
    cta: "Saznaj više",
    href: "#contact",
    external: false,
  },
  {
    icon: Crosshair,
    title: "Analiza tehnike trčanja",
    description:
      "Video analiza tvog trkačkog koraka uz detaljne instrukcije za korekciju forme. Sprečavamo povrede pre nego što nastanu.",
    cta: "Zakaži analizu",
    href: "#contact",
    external: false,
  },
  {
    icon: Baby,
    title: "Sport za decu",
    description:
      "Strukturirani sportski program za decu. Osnove atletike, koordinacija, brzina i ljubav prema kretanju uz stručno vođstvo.",
    cta: "Više informacija",
    href: "#contact",
    external: false,
  },
];

export default function Services() {
  const handleClick = (href: string, external: boolean) => {
    if (external) {
      window.open(href, "_blank", "noopener noreferrer");
    } else {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="services" className="py-24 bg-[#0a0a0a]">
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
            <span className="text-[#f5e642] text-xs uppercase tracking-widest font-medium">Usluge</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
            Šta nudim <span className="text-[#f5e642]">trkačima</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group bg-[#141414] border border-[#2a2a2a] p-6 hover:border-[#f5e642]/50 hover:bg-[#141414] transition-all duration-300 cursor-pointer relative overflow-hidden"
              onClick={() => handleClick(service.href, service.external)}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-[#f5e642]/0 group-hover:bg-[#f5e642]/[0.03] transition-colors duration-300" />

              <div className="relative">
                <div className="w-10 h-10 bg-[#f5e642]/10 border border-[#f5e642]/20 flex items-center justify-center mb-5 group-hover:bg-[#f5e642]/20 transition-colors">
                  <service.icon className="w-5 h-5 text-[#f5e642]" />
                </div>

                <h3 className="text-white font-bold text-lg mb-3 group-hover:text-[#f5e642] transition-colors">
                  {service.title}
                </h3>

                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>

                <div className="flex items-center gap-1.5 text-[#f5e642] text-xs font-bold uppercase tracking-wide">
                  {service.cta}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
