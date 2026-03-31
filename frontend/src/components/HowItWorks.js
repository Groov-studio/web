import { ClipboardCheck, Salad, TrendingUp } from "lucide-react";

const steps = [
  {
    icon: ClipboardCheck,
    number: "01",
    title: "Evaluación inicial",
    description: "Nos conocemos y evaluamos dónde estás. Definimos objetivos claros y realistas juntos.",
  },
  {
    icon: Salad,
    number: "02",
    title: "Plan a tu medida",
    description: "Creamos un plan nutricional flexible adaptado a tu rutina, gustos y estilo de vida real.",
  },
  {
    icon: TrendingUp,
    number: "03",
    title: "Seguimiento continuo",
    description: "Ajustamos semanalmente según tu evolución. Aprendemos y avanzamos juntos hasta el resultado.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="proceso"
      data-testid="how-it-works-section"
      className="py-24 md:py-32 bg-[#F2EBE5]/50"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-[#D4A373] uppercase tracking-[0.2em] mb-4 block">
            Cómo funciona
          </span>
          <h2 className="font-['Outfit'] text-4xl sm:text-5xl font-medium text-[#2B2F2A] tracking-tight">
            Tres pasos hacia{" "}
            <span className="text-[#4A5D23]">tu bienestar</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, i) => (
            <div
              key={i}
              data-testid={`step-${i}`}
              className="bg-white rounded-3xl p-8 md:p-10 border border-[#4A5D23]/10 hover:shadow-[0_8px_32px_rgba(43,47,42,0.06)] transition-all duration-300 group"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#4A5D23]/8 flex items-center justify-center group-hover:bg-[#4A5D23] transition-colors duration-300">
                  <step.icon className="w-6 h-6 text-[#4A5D23] group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="font-['Outfit'] text-4xl font-light text-[#4A5D23]/20">
                  {step.number}
                </span>
              </div>
              <h3 className="font-['Outfit'] text-xl font-medium text-[#2B2F2A] mb-3">
                {step.title}
              </h3>
              <p className="text-[#5C615A] leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
