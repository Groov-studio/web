import { Check, ArrowRight } from "lucide-react";

const programs = [
  {
    duration: "4 Semanas",
    focus: "Reinicio rápido",
    price: "149",
    features: [
      "Plan nutricional inicial personalizado",
      "2 sesiones de revisión",
      "Soporte por chat",
      "Guía de recetas saludables",
    ],
    popular: false,
  },
  {
    duration: "8 Semanas",
    focus: "Cambio de hábitos",
    price: "249",
    features: [
      "Plan nutricional dinámico",
      "4 sesiones de revisión",
      "Ajustes semanales",
      "Soporte prioritario 24/7",
      "Planificación de menús",
    ],
    popular: true,
  },
  {
    duration: "12 Semanas",
    focus: "Transformación total",
    price: "349",
    features: [
      "Reeducación alimentaria completa",
      "6 sesiones de revisión",
      "Acompañamiento VIP",
      "Mantenimiento a largo plazo",
      "Sesión de cierre + plan futuro",
      "Acceso a comunidad privada",
    ],
    popular: false,
  },
];

export default function ProgramsSection() {
  return (
    <section
      id="programas"
      data-testid="programs-section"
      className="py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-[#D4A373] uppercase tracking-[0.2em] mb-4 block">
            Programas
          </span>
          <h2 className="font-['Outfit'] text-4xl sm:text-5xl font-medium text-[#2B2F2A] tracking-tight mb-4">
            Encuentra el ritmo{" "}
            <span className="text-[#4A5D23]">perfecto para ti</span>
          </h2>
          <p className="text-lg text-[#5C615A] max-w-2xl mx-auto">
            Elige el programa que mejor se adapte a tus objetivos. Todos incluyen evaluación inicial y plan personalizado.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {programs.map((program, i) => (
            <div
              key={i}
              data-testid={`program-card-${i}`}
              className={`relative rounded-3xl p-8 md:p-10 border transition-all duration-300 hover:shadow-[0_12px_40px_rgba(43,47,42,0.08)] ${
                program.popular
                  ? "bg-[#4A5D23] text-white border-[#4A5D23]"
                  : "bg-white border-[#4A5D23]/10"
              }`}
            >
              {program.popular && (
                <span className="absolute -top-3 left-8 bg-[#D4A373] text-white text-xs font-semibold uppercase tracking-wider px-4 py-1.5 rounded-full">
                  Más popular
                </span>
              )}
              <div className="mb-6">
                <p
                  className={`text-sm font-medium uppercase tracking-[0.15em] mb-2 ${
                    program.popular ? "text-white/70" : "text-[#D4A373]"
                  }`}
                >
                  {program.focus}
                </p>
                <h3 className="font-['Outfit'] text-2xl font-medium mb-1">
                  {program.duration}
                </h3>
                <div className="flex items-baseline gap-1 mt-4">
                  <span className="font-['Outfit'] text-4xl font-semibold">
                    {program.price}€
                  </span>
                  <span
                    className={`text-sm ${
                      program.popular ? "text-white/60" : "text-[#5C615A]"
                    }`}
                  >
                    /programa
                  </span>
                </div>
              </div>

              <ul className="space-y-3 mb-8">
                {program.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check
                      className={`w-4 h-4 mt-0.5 flex-shrink-0 ${
                        program.popular ? "text-[#D4A373]" : "text-[#4A5D23]"
                      }`}
                    />
                    <span
                      className={`text-sm leading-relaxed ${
                        program.popular ? "text-white/90" : "text-[#5C615A]"
                      }`}
                    >
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#reservar"
                data-testid={`program-cta-${i}`}
                className={`flex items-center justify-center gap-2 w-full rounded-full py-3.5 text-sm font-medium transition-all duration-300 group ${
                  program.popular
                    ? "bg-white text-[#4A5D23] hover:bg-white/90"
                    : "bg-[#4A5D23] text-white hover:bg-[#3D4D1D]"
                }`}
              >
                Empezar ahora
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
