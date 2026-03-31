import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      data-testid="hero-section"
      className="relative pt-28 pb-20 md:pt-36 md:pb-32 overflow-hidden"
    >
      {/* Subtle decorative circle */}
      <div className="absolute top-20 right-0 w-[500px] h-[500px] rounded-full bg-[#D4A373]/10 blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#4A5D23]/5 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
        {/* Text content */}
        <div className="animate-fade-in-up">
          <span className="inline-block text-sm font-medium text-[#D4A373] uppercase tracking-[0.2em] mb-6">
            Coaching nutricional en Valencia
          </span>
          <h1 className="font-['Outfit'] text-4xl sm:text-5xl lg:text-6xl font-medium text-[#2B2F2A] tracking-tight leading-[1.1] mb-6">
            Tu salud,{" "}
            <span className="text-[#4A5D23]">a tu ritmo.</span>
            <br />
            <span className="text-[#5C615A] text-3xl sm:text-4xl lg:text-5xl font-light">
              Aquí no te juzgamos.
            </span>
          </h1>
          <p className="text-lg text-[#5C615A] leading-relaxed mb-8 max-w-lg">
            Aprende a comer bien sin dietas restrictivas ni estrés. Acompañamiento personalizado presencial y online.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#reservar"
              data-testid="hero-cta-primary"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#4A5D23] text-white px-8 py-4 text-base font-medium hover:bg-[#3D4D1D] transition-all duration-300 hover:shadow-xl hover:shadow-[#4A5D23]/20 group"
            >
              Reserva tu valoración gratuita
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a
              href="#programas"
              data-testid="hero-cta-secondary"
              className="inline-flex items-center justify-center rounded-full border-2 border-[#4A5D23]/20 text-[#4A5D23] px-8 py-4 text-base font-medium hover:border-[#4A5D23]/40 hover:bg-[#4A5D23]/5 transition-all duration-300"
            >
              Ver programas
            </a>
          </div>
        </div>

        {/* Hero image */}
        <div className="animate-fade-in-up-delay-1 relative">
          <div className="relative rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(43,47,42,0.1)]">
            <img
              src="https://images.pexels.com/photos/7529492/pexels-photo-7529492.jpeg"
              alt="Estilo de vida saludable"
              className="w-full h-[400px] md:h-[520px] object-cover"
              data-testid="hero-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B2F2A]/10 to-transparent" />
          </div>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -left-4 md:-left-8 bg-white rounded-2xl p-4 shadow-[0_8px_32px_rgba(43,47,42,0.08)] animate-fade-in-up-delay-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#4A5D23]/10 flex items-center justify-center">
                <span className="text-[#4A5D23] font-semibold text-sm">+200</span>
              </div>
              <div>
                <p className="text-xs text-[#5C615A]">Clientes satisfechos</p>
                <p className="text-sm font-semibold text-[#2B2F2A]">en Valencia y online</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
