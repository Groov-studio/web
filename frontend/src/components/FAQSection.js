import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "¿Necesito experiencia previa en nutrición?",
    answer:
      "Para nada. Nuestro enfoque es educativo y práctico. Te enseñamos desde cero a entender lo que comes y cómo afecta a tu cuerpo, sin tecnicismos ni complicaciones.",
  },
  {
    question: "¿Es una dieta estricta?",
    answer:
      "No. Creemos en la flexibilidad. Diseñamos planes adaptados a tus gustos, tu agenda y tu vida. No vas a pasar hambre ni a eliminar grupos de alimentos.",
  },
  {
    question: "¿Las sesiones son presenciales u online?",
    answer:
      "Ofrecemos ambas modalidades. Puedes venir a nuestra consulta en Valencia o trabajar con nosotros de forma 100% online con el mismo nivel de acompañamiento.",
  },
  {
    question: "¿Cuánto tiempo se tarda en ver resultados?",
    answer:
      "Depende de cada persona y sus objetivos, pero la mayoría nota cambios positivos (más energía, mejor digestión, mejor relación con la comida) desde las primeras 2-3 semanas.",
  },
  {
    question: "¿Qué incluye la valoración inicial gratuita?",
    answer:
      "Una sesión de 20-30 minutos donde hablamos de tus objetivos, tu situación actual y te explicamos cómo podemos ayudarte. Sin compromiso.",
  },
  {
    question: "¿Puedo cambiar de programa después de empezar?",
    answer:
      "Sí, siempre nos adaptamos. Si sientes que necesitas más o menos acompañamiento, ajustamos tu programa sin problema.",
  },
];

export default function FAQSection() {
  return (
    <section
      id="faq"
      data-testid="faq-section"
      className="py-24 md:py-32"
    >
      <div className="max-w-3xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <span className="text-sm font-medium text-[#D4A373] uppercase tracking-[0.2em] mb-4 block">
            Preguntas frecuentes
          </span>
          <h2 className="font-['Outfit'] text-4xl sm:text-5xl font-medium text-[#2B2F2A] tracking-tight">
            Resolvemos tus{" "}
            <span className="text-[#4A5D23]">dudas</span>
          </h2>
        </div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              data-testid={`faq-item-${i}`}
              className="bg-white rounded-2xl border border-[#4A5D23]/10 px-6 overflow-hidden"
            >
              <AccordionTrigger
                data-testid={`faq-trigger-${i}`}
                className="text-left text-base font-medium text-[#2B2F2A] hover:text-[#4A5D23] hover:no-underline py-5"
              >
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-[#5C615A] leading-relaxed pb-5">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
