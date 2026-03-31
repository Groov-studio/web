import { Heart, Utensils, Users } from "lucide-react";

const benefits = [
  {
    icon: Utensils,
    title: "Sin restricciones extremas",
    description:
      "Planes 100% personalizados a tu rutina. Comes lo que te gusta, aprendiendo a equilibrarlo.",
  },
  {
    icon: Heart,
    title: "Mejora tu relación con la comida",
    description:
      "Dejamos atrás la culpa y las dietas yoyó. Trabajamos tu bienestar desde la raíz.",
  },
  {
    icon: Users,
    title: "Acompañamiento constante",
    description:
      "No estás solo/a. Seguimiento continuo y ajustes semanales según tu evolución real.",
  },
];

export default function ValueSection() {
  return (
    <section
      id="beneficios"
      data-testid="value-section"
      className="py-24 md:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Image */}
          <div className="relative rounded-3xl overflow-hidden">
            <img
              src="https://images.pexels.com/photos/25745505/pexels-photo-25745505.jpeg"
              alt="Ingredientes frescos mediterráneos"
              className="w-full h-[360px] md:h-[480px] object-cover rounded-3xl"
              data-testid="value-image"
            />
          </div>

          {/* Content */}
          <div>
            <span className="text-sm font-medium text-[#D4A373] uppercase tracking-[0.2em] mb-4 block">
              Nuestro enfoque
            </span>
            <h2 className="font-['Outfit'] text-4xl sm:text-5xl font-medium text-[#2B2F2A] tracking-tight mb-6">
              Esto se adapta a tu vida,{" "}
              <span className="text-[#4A5D23]">no al revés.</span>
            </h2>
            <p className="text-lg text-[#5C615A] leading-relaxed mb-10">
              No vendemos dietas milagro. Trabajamos contigo para crear hábitos sostenibles que se integren en tu día a día real.
            </p>

            <div className="space-y-8">
              {benefits.map((b, i) => (
                <div key={i} className="flex gap-5 group" data-testid={`benefit-${i}`}>
                  <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-[#4A5D23]/8 flex items-center justify-center group-hover:bg-[#4A5D23]/15 transition-colors duration-300">
                    <b.icon className="w-5 h-5 text-[#4A5D23]" />
                  </div>
                  <div>
                    <h3 className="font-['Outfit'] text-lg font-medium text-[#2B2F2A] mb-1">
                      {b.title}
                    </h3>
                    <p className="text-[#5C615A] leading-relaxed">{b.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
