"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Calendar, Users, BookOpen, Award, Bike } from "lucide-react";

const credentials = [
  { icon: GraduationCap, label: "Profesor fizičkog vaspitanja" },
  { icon: Calendar, label: "Trener od 2016. godine" },
  { icon: Award, label: "Specijalizacija trčanje od 2018." },
  { icon: Users, label: "Trener BRC (Belgrade Running Club)" },
  { icon: BookOpen, label: "Autor na Trcanje.rs" },
  { icon: Bike, label: "Ironman & triatlonski trening" },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#0a0a0a]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-12"
        >
          <div className="w-8 h-px bg-[#f5e642]" />
          <span className="text-[#f5e642] text-xs uppercase tracking-widest font-medium">O treneru</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Photos */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Main large photo */}
            <div className="relative aspect-4/5 overflow-hidden border border-border">
              <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-accent z-10" />
              <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-accent z-10" />
              <Image
                src="/images/drasko-training.jpg"
                alt="Draško Stanković — trener trčanja"
                fill
                className="object-cover object-top grayscale hover:grayscale-0 transition-all duration-700"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
              {/* Dark overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-background/60 via-transparent to-transparent" />
            </div>

            {/* Small inset photo */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-2 border-accent overflow-hidden hidden sm:block">
              <Image
                src="/images/drasko-snow.jpg"
                alt="Draško trčanje po snegu"
                fill
                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                sizes="128px"
              />
            </div>

            {/* Badge */}
            <div className="absolute -bottom-4 left-0 bg-[#f5e642] text-black px-4 py-2 text-xs font-black uppercase tracking-wide">
              DRA Running Academy ⚡️
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            {/* Profile picture + name */}
            <div className="flex items-center gap-4 mb-6">
              <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-accent shrink-0">
                <Image
                  src="/images/drasko-profile.jpg"
                  alt="Draško Stanković"
                  fill
                  className="object-cover"
                  sizes="64px"
                />
              </div>
              <div>
                <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none">
                  Draško <span className="text-[#f5e642]">Stanković</span>
                </h2>
                <p className="text-gray-400 text-sm mt-1">Trener trčanja · @drale.running.academy</p>
              </div>
            </div>

            <p className="text-gray-300 text-base leading-relaxed mb-5">
              Profesor fizičkog vaspitanja sa više od 8 godina iskustva u trenerskom radu.
              Od 2018. specijalizujem se za trčanje i endurance sportove — pomažem trkačima
              svih nivoa da ostvare svoje ciljeve, od prvog trčećeg koraka do Ironman cilja.
            </p>

            <p className="text-gray-400 text-base leading-relaxed mb-5">
              Pokrenuo sam projekat <span className="text-[#f5e642] font-semibold">Trčimo zajedno</span> —
              besplatne nedeljne grupne treninge na Ada Ciganliji za sve trkače kojima treba
              ekipa, motivacija i stručna podrška. Svake nedelje u 10h, svi su dobrodošli.
            </p>

            <p className="text-gray-400 text-base leading-relaxed mb-8">
              Trener sam u <span className="text-white font-medium">Belgrade Running Club-u</span>,
              online kouč na <span className="text-white font-medium">TrainingPeaks</span> platformi,
              i autor stručnih tekstova na <span className="text-white font-medium">Trcanje.rs</span>.
              Moja filozofija: <em className="text-[#f5e642] not-italic">svaki trkač ima potencijal — moj posao je da ga probudim.</em>
            </p>

            {/* Credentials grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
              {credentials.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.07 }}
                  className="flex items-center gap-3 text-sm text-gray-300"
                >
                  <div className="w-8 h-8 bg-[#f5e642]/10 border border-accent/20 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-[#f5e642]" />
                  </div>
                  {item.label}
                </motion.div>
              ))}
            </div>

            <div className="flex gap-3 flex-wrap">
              <a
                href="https://www.trainingpeaks.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs border border-[#2a2a2a] text-gray-400 px-4 py-2 hover:border-accent hover:text-accent transition-colors uppercase tracking-wide"
              >
                TrainingPeaks
              </a>
              <a
                href="https://www.trcanje.rs/author/drasko-stankovic/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs border border-[#2a2a2a] text-gray-400 px-4 py-2 hover:border-accent hover:text-accent transition-colors uppercase tracking-wide"
              >
                Trcanje.rs
              </a>
              <a
                href="https://www.instagram.com/drale.running.academy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs border border-[#2a2a2a] text-gray-400 px-4 py-2 hover:border-accent hover:text-accent transition-colors uppercase tracking-wide"
              >
                Instagram
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
