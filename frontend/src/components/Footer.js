import { Link } from "react-router-dom";
import { Leaf, Mail, Phone, MapPin, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer data-testid="footer" className="bg-[#2B2F2A] text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-3 gap-12 md:gap-16 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Leaf className="w-5 h-5 text-[#D4A373]" />
              <span className="font-['Outfit'] text-lg font-semibold tracking-tight">
                Healthy Diet
              </span>
            </div>
            <p className="text-white/60 leading-relaxed text-sm max-w-xs">
              Coaching nutricional y de hábitos saludables en Valencia y online. Tu salud, a tu ritmo.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-['Outfit'] font-medium mb-4 text-sm uppercase tracking-wider text-white/40">
              Navegación
            </h4>
            <div className="space-y-3">
              {[
                { href: "#beneficios", label: "Beneficios" },
                { href: "#proceso", label: "Proceso" },
                { href: "#programas", label: "Programas" },
                { href: "#testimonios", label: "Testimonios" },
                { href: "#faq", label: "FAQ" },
                { href: "#reservar", label: "Reservar cita" },
              ].map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="block text-sm text-white/60 hover:text-[#D4A373] transition-colors duration-200"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-['Outfit'] font-medium mb-4 text-sm uppercase tracking-wider text-white/40">
              Contacto
            </h4>
            <div className="space-y-3">
              <a
                href="mailto:Healthydietvalencia@gmail.com"
                data-testid="footer-email"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-[#D4A373] transition-colors duration-200"
              >
                <Mail className="w-4 h-4" />
                Healthydietvalencia@gmail.com
              </a>
              <a
                href="tel:+34627450018"
                data-testid="footer-phone"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-[#D4A373] transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                +34 627 450 018
              </a>
              <div className="flex items-center gap-3 text-sm text-white/60">
                <MapPin className="w-4 h-4" />
                Valencia, España
              </div>
              <a
                href="https://www.instagram.com/healthydietvalencia/"
                data-testid="footer-instagram"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sm text-white/60 hover:text-[#D4A373] transition-colors duration-200"
              >
                <Instagram className="w-4 h-4" />
                @healthydietvalencia
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/40">
            © {new Date().getFullYear()} Healthy Diet. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link to="/politica-privacidad" className="text-xs text-white/40 hover:text-white/60 transition-colors">
              Política de privacidad
            </Link>
            <Link to="/terminos-condiciones" className="text-xs text-white/40 hover:text-white/60 transition-colors">
              Términos y condiciones
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
