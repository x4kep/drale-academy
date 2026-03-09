"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const articles = [
  {
    title: "Kompletan vodič za trening tehnike trčanja",
    excerpt:
      "Sve što bi trebalo da znate o tehnici trčanja — od doskoka stopala, kadence, disanja do pokreta ruku.",
    date: "5. januar 2022.",
    url: "https://www.trcanje.rs/magazin/sve-sto-bi-trebalo-da-znate-o-tehnici-trcanja/",
    tag: "Tehnika",
  },
  {
    title: "Kako se pripremiti za prvi polumaraton",
    excerpt:
      "Korak po korak vodič za početnike koji sanjaju o prvom polumaratonu. Plan, ishrana, oporavak.",
    date: "4. mart 2020.",
    url: "https://www.trcanje.rs/author/drasko-stankovic/",
    tag: "Priprema",
  },
  {
    title: "7 vežbi za poboljšanje tehnike trčanja",
    excerpt:
      "Praktične vežbe koje možeš odmah primeniti da poboljšaš svoju formu i smanjiš rizik od povreda.",
    date: "2022.",
    url: "https://www.trcanje.rs/naslovna/7-vezbi-za-poboljsanje-tehnike-trcanja/",
    tag: "Vežbe",
  },
];

export default function Articles() {
  return (
    <section id="articles" className="py-24 bg-[#141414]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 gap-4"
        >
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-px bg-[#f5e642]" />
              <span className="text-[#f5e642] text-xs uppercase tracking-widest font-medium">Tekstovi</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tight">
              Znanje o <span className="text-[#f5e642]">trčanju</span>
            </h2>
          </div>
          <a
            href="https://www.trcanje.rs/author/drasko-stankovic/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#f5e642] transition-colors border border-[#2a2a2a] hover:border-[#f5e642] px-4 py-2 whitespace-nowrap"
          >
            Svi tekstovi
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Article cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {articles.map((article, i) => (
            <motion.a
              key={article.title}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="group bg-[#0a0a0a] border border-[#2a2a2a] p-6 hover:border-[#f5e642]/40 transition-colors duration-300 block"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="text-[#f5e642] text-xs font-bold uppercase tracking-wide border border-[#f5e642]/30 px-2 py-0.5">
                  {article.tag}
                </span>
                <ArrowUpRight className="w-4 h-4 text-gray-600 group-hover:text-[#f5e642] transition-colors" />
              </div>

              <h3 className="text-white font-bold text-base mb-3 group-hover:text-[#f5e642] transition-colors leading-snug">
                {article.title}
              </h3>

              <p className="text-gray-500 text-sm leading-relaxed mb-4">{article.excerpt}</p>

              <div className="text-gray-700 text-xs">{article.date} · Trcanje.rs</div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
