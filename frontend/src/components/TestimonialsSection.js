import { useState } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Laura M.",
    text: "Después de años con dietas que no funcionaban, por fin entendí qué estaba haciendo mal. El acompañamiento es increíble, siempre sentí que me escuchaban y adaptaban todo a mi vida real.",
    result: "Perdió 8kg en 12 semanas",
    image: "https://images.pexels.com/photos/6739130/pexels-photo-6739130.jpeg",
  },
  {
    name: "Carlos R.",
    text: "Lo mejor fue aprender a comer sin sentir que estoy a dieta. Ahora sé planificar mis comidas, disfruto cocinando y tengo mucha más energía en el día a día.",
    result: "Mejoró su composición corporal",
    image: "https://images.unsplash.com/photo-1634552516330-ab1ccc0f605e",
  },
  {
    name: "Ana P.",
    text: "Buscaba algo diferente a las típicas dietas restrictivas y lo encontré. El equipo de Healthy Diet me ayudó a cambiar mi relación con la comida de forma natural y sin agobios.",
    result: "Cambió su relación con la comida",
    image: "https://images.unsplash.com/photo-1713145869505-18f4434f127c",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((p) => (p + 1) % testimonials.length);
  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);

  const t = testimonials[current];

  return (
    <section
      id="testimonios"
      data-testid="testimonials-section"
      className="py-24 md:py-32 bg-[#F2EBE5]/50"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-[#D4A373] uppercase tracking-[0.2em] mb-4 block">
            Testimonios
          </span>
          <h2 className="font-['Outfit'] text-4xl sm:text-5xl font-medium text-[#2B2F2A] tracking-tight">
            Historias reales de{" "}
            <span className="text-[#4A5D23]">transformación</span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto">
          <div
            data-testid={`testimonial-${current}`}
            className="bg-white rounded-3xl p-8 md:p-12 border border-[#4A5D23]/10 shadow-[0_8px_32px_rgba(43,47,42,0.04)]"
          >
            <Quote className="w-10 h-10 text-[#4A5D23]/15 mb-6" />
            <p className="text-lg md:text-xl text-[#2B2F2A] leading-relaxed mb-8 font-light">
              "{t.text}"
            </p>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-['Outfit'] font-medium text-[#2B2F2A]">{t.name}</p>
                  <p className="text-sm text-[#4A5D23] font-medium">{t.result}</p>
                </div>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="w-4 h-4 fill-[#D4A373] text-[#D4A373]"
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              data-testid="testimonial-prev"
              className="w-10 h-10 rounded-full border border-[#4A5D23]/20 flex items-center justify-center hover:bg-[#4A5D23] hover:text-white hover:border-[#4A5D23] transition-all duration-300 text-[#4A5D23]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  data-testid={`testimonial-dot-${i}`}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    i === current
                      ? "bg-[#4A5D23] w-6"
                      : "bg-[#4A5D23]/20 hover:bg-[#4A5D23]/40"
                  }`}
                />
              ))}
            </div>
            <button
              onClick={next}
              data-testid="testimonial-next"
              className="w-10 h-10 rounded-full border border-[#4A5D23]/20 flex items-center justify-center hover:bg-[#4A5D23] hover:text-white hover:border-[#4A5D23] transition-all duration-300 text-[#4A5D23]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
