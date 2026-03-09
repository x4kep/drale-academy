"use client";

import { useState, useEffect } from "react";
import { Menu, X, Instagram, Zap } from "lucide-react";

const navLinks = [
  { label: "O meni", href: "#about" },
  { label: "Usluge", href: "#services" },
  { label: "Programi", href: "#programs" },
  { label: "Rezultati", href: "#testimonials" },
  { label: "Tekstovi", href: "#articles" },
  { label: "Kontakt", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#0a0a0a]/95 backdrop-blur-md border-b border-[#2a2a2a]" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <a
          href="#"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="flex items-center gap-1.5 font-bold text-xl tracking-tight"
        >
          <Zap className="w-5 h-5 text-[#f5e642]" fill="#f5e642" />
          <span className="text-white">DRA</span>
          <span className="text-[#f5e642] text-sm font-normal hidden sm:inline">Running Academy</span>
        </a>

        {/* Desktop links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="text-sm text-gray-300 hover:text-[#f5e642] transition-colors duration-200 font-medium tracking-wide uppercase"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        {/* Desktop right */}
        <div className="hidden md:flex items-center gap-4">
          <a
            href="https://www.instagram.com/drale.running.academy/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pratite DRA na Instagramu"
            className="text-gray-400 hover:text-[#f5e642] transition-colors"
          >
            <Instagram className="w-5 h-5" />
          </a>
          <button
            onClick={() => handleNav("#contact")}
            className="bg-[#f5e642] text-black text-sm font-bold px-4 py-2 hover:bg-white transition-colors duration-200 uppercase tracking-wide"
          >
            Zakaži
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white p-1"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden ${
          open ? "max-h-screen bg-[#0a0a0a] border-b border-[#2a2a2a]" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col px-4 pb-4 gap-1">
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                className="w-full text-left py-3 text-gray-300 hover:text-[#f5e642] transition-colors text-base font-medium border-b border-[#1c1c1c]"
              >
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-3">
            <button
              onClick={() => handleNav("#contact")}
              className="w-full bg-[#f5e642] text-black font-bold py-3 text-sm uppercase tracking-wide"
            >
              Zakaži konsultaciju
            </button>
          </li>
        </ul>
      </div>
    </header>
  );
}
