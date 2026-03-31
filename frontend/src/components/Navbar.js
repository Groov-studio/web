import { useState, useEffect } from "react";
import { Menu, X, Leaf } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { href: "#beneficios", label: "Beneficios" },
    { href: "#proceso", label: "Proceso" },
    { href: "#programas", label: "Programas" },
    { href: "#testimonios", label: "Testimonios" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <nav
      data-testid="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-[0_2px_20px_rgba(43,47,42,0.06)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between h-16 md:h-20">
        <a href="#" className="flex items-center gap-2 group" data-testid="navbar-logo">
          <Leaf className="w-6 h-6 text-[#4A5D23] transition-transform duration-300 group-hover:rotate-12" />
          <span className="font-['Outfit'] text-xl font-semibold text-[#2B2F2A] tracking-tight">
            Healthy Diet
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#5C615A] hover:text-[#4A5D23] transition-colors duration-200"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservar"
            data-testid="navbar-cta"
            className="rounded-full bg-[#4A5D23] text-white px-6 py-2.5 text-sm font-medium hover:bg-[#3D4D1D] transition-all duration-300 hover:shadow-lg"
          >
            Reserva tu cita
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          data-testid="mobile-menu-toggle"
          className="md:hidden p-2 text-[#2B2F2A]"
          onClick={() => setOpen(!open)}
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-[#4A5D23]/10 px-6 py-6 space-y-4">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block text-base font-medium text-[#5C615A] hover:text-[#4A5D23] transition-colors"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservar"
            onClick={() => setOpen(false)}
            className="block w-full text-center rounded-full bg-[#4A5D23] text-white px-6 py-3 text-sm font-medium hover:bg-[#3D4D1D] transition-all"
          >
            Reserva tu cita
          </a>
        </div>
      )}
    </nav>
  );
}
