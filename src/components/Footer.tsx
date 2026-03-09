import { Instagram, Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] border-t border-[#2a2a2a] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-center gap-1.5 font-bold text-xl">
            <Zap className="w-5 h-5 text-[#f5e642]" fill="#f5e642" />
            <span className="text-white">DRA</span>
            <span className="text-[#f5e642] text-sm font-normal">Running Academy</span>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap justify-center gap-6 text-sm text-gray-400">
            {[
              { label: "O meni", href: "#about" },
              { label: "Usluge", href: "#services" },
              { label: "Programi", href: "#programs" },
              { label: "Kontakt", href: "#contact" },
            ].map((link) => (
              <a key={link.href} href={link.href} className="hover:text-[#f5e642] transition-colors">
                {link.label}
              </a>
            ))}
          </nav>

          {/* Social */}
          <a
            href="https://www.instagram.com/drale.running.academy/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Pratite DRA na Instagramu"
            className="flex items-center gap-2 text-gray-400 hover:text-[#f5e642] transition-colors text-sm"
          >
            <Instagram className="w-4 h-4" />
            @drale.running.academy
          </a>
        </div>

        <div className="mt-8 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} DRA - Drale Running Academy. Sva prava zadržana. Draško Stanković.
        </div>
      </div>
    </footer>
  );
}
