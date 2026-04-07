import { Leaf, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function TermsConditions() {
  return (
    <div data-testid="terms-conditions-page" className="min-h-screen bg-[#FAF9F6]">
      {/* Header */}
      <header className="bg-white border-b border-[#4A5D23]/10 px-6 md:px-12 py-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <Leaf className="w-5 h-5 text-[#4A5D23]" />
            <span className="font-['Outfit'] text-lg font-semibold text-[#2B2F2A]">
              Healthy Diet
            </span>
          </Link>
          <Link
            to="/"
            className="flex items-center gap-2 text-sm text-[#5C615A] hover:text-[#4A5D23] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al inicio
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 md:px-12 py-16">
        <h1 className="font-['Outfit'] text-4xl font-medium text-[#2B2F2A] mb-2">
          Términos y Condiciones
        </h1>
        <p className="text-sm text-[#5C615A] mb-12">
          Última actualización: {new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}
        </p>

        <div className="prose prose-lg max-w-none space-y-8 text-[#2B2F2A]">
          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              1. Información general
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), se pone a disposición del usuario la siguiente información:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Titular:</strong> Healthy Diet, S.L.</li>
                <li><strong>Domicilio:</strong> Valencia, Comunidad Valenciana, España</li>
                <li><strong>Email:</strong> Healthydietvalencia@gmail.com</li>
                <li><strong>Actividad:</strong> Servicios de coaching nutricional y asesoramiento en hábitos saludables</li>
              </ul>
              <p>El presente documento regula las condiciones de uso del sitio web de Healthy Diet (en adelante, "el sitio web") y la contratación de los servicios ofrecidos a través del mismo.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              2. Objeto y ámbito de aplicación
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>Estos términos y condiciones regulan el acceso y uso de este sitio web, así como la contratación de los servicios de coaching nutricional ofrecidos por Healthy Diet, tanto en modalidad presencial en Valencia como online.</p>
              <p>El acceso al sitio web atribuye al usuario la condición de usuario e implica la aceptación plena y sin reservas de todas las disposiciones incluidas en estos términos y condiciones. El usuario declara ser mayor de 18 años y tener capacidad legal para contratar.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              3. Descripción de los servicios
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>Healthy Diet ofrece servicios de coaching nutricional y de hábitos saludables, que incluyen:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Sesión de valoración inicial gratuita:</strong> primera toma de contacto para evaluar las necesidades y objetivos del usuario. Esta sesión no supone compromiso de contratación.</li>
                <li><strong>Programa de 4 semanas (Reinicio rápido):</strong> incluye plan nutricional inicial personalizado, 2 sesiones de revisión, soporte por chat y guía de recetas saludables.</li>
                <li><strong>Programa de 8 semanas (Cambio de hábitos):</strong> incluye plan nutricional dinámico, 4 sesiones de revisión, ajustes semanales, soporte prioritario y planificación de menús.</li>
                <li><strong>Programa de 12 semanas (Transformación total):</strong> incluye reeducación alimentaria completa, 6 sesiones de revisión, acompañamiento VIP, mantenimiento a largo plazo, sesión de cierre con plan futuro y acceso a comunidad privada.</li>
              </ul>
              <p><strong>Importante:</strong> Los servicios de Healthy Diet son de coaching nutricional y educación alimentaria. No constituyen un servicio médico, diagnóstico ni tratamiento de enfermedades. En caso de patologías o condiciones médicas, se recomienda consultar con un profesional sanitario cualificado.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              4. Proceso de contratación
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>La contratación de los servicios se realiza siguiendo estos pasos:</p>
              <ol className="list-decimal pl-6 space-y-1">
                <li>El usuario solicita una sesión de valoración gratuita a través del formulario de reserva del sitio web.</li>
                <li>Healthy Diet contacta al usuario para confirmar la cita y realizar la sesión de valoración.</li>
                <li>Durante o después de la valoración, el usuario decide si desea contratar alguno de los programas ofrecidos.</li>
                <li>En caso afirmativo, se formaliza la contratación y se procede al pago del programa seleccionado.</li>
              </ol>
              <p>La confirmación de reserva de una sesión de valoración no implica obligación de contratación de ningún programa.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              5. Precios y forma de pago
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>Los precios indicados en el sitio web incluyen el IVA aplicable conforme a la legislación española vigente. Healthy Diet se reserva el derecho a modificar los precios en cualquier momento, si bien los cambios no afectarán a los servicios ya contratados.</p>
              <p>El pago de los programas se realizará mediante los medios de pago indicados en el momento de la contratación. El programa comienza una vez confirmado el pago completo.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              6. Derecho de desistimiento
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>De conformidad con el Real Decreto Legislativo 1/2007, de 16 de noviembre, por el que se aprueba el texto refundido de la Ley General para la Defensa de los Consumidores y Usuarios, el usuario tiene derecho a desistir del contrato en un plazo de <strong>14 días naturales</strong> desde la fecha de contratación, sin necesidad de justificación.</p>
              <p>Para ejercer el derecho de desistimiento, deberá notificarlo por escrito a <strong>Healthydietvalencia@gmail.com</strong> antes de la finalización del plazo. En caso de que el servicio haya comenzado a prestarse con el consentimiento expreso del usuario antes del fin del plazo de desistimiento, el usuario deberá abonar la parte proporcional del servicio ya prestado.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              7. Cancelación y reprogramación de citas
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>Las sesiones programadas pueden cancelarse o reprogramarse con un mínimo de <strong>24 horas de antelación</strong> sin coste alguno, notificándolo a Healthydietvalencia@gmail.com o a través de WhatsApp.</p>
              <p>Las sesiones canceladas con menos de 24 horas de antelación o las ausencias sin aviso previo se considerarán sesiones consumidas del programa contratado.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              8. Obligaciones del usuario
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>El usuario se compromete a:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Proporcionar información veraz y actualizada al completar los formularios del sitio web</li>
                <li>Informar de cualquier condición de salud relevante que pueda afectar al servicio de coaching nutricional</li>
                <li>Utilizar el sitio web de conformidad con la ley, la moral, el orden público y los presentes términos</li>
                <li>No reproducir, distribuir ni modificar los contenidos del sitio web sin autorización expresa</li>
                <li>Respetar los horarios de comunicación establecidos para el seguimiento por WhatsApp o chat</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              9. Limitación de responsabilidad
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>Healthy Diet no garantiza resultados específicos derivados de sus programas de coaching nutricional, ya que estos dependen de múltiples factores individuales del usuario, incluyendo su adherencia al plan, condiciones de salud preexistentes y factores de estilo de vida.</p>
              <p>Los resultados mostrados en testimonios son experiencias individuales y no constituyen una garantía de resultados similares.</p>
              <p>Healthy Diet no será responsable de los daños derivados del uso incorrecto del sitio web, interrupciones del servicio por causas de fuerza mayor, o del incumplimiento de estas condiciones por parte del usuario.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              10. Propiedad intelectual e industrial
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>Todos los contenidos del sitio web (textos, imágenes, diseños, logotipos, planes nutricionales, material educativo) son propiedad de Healthy Diet o de sus legítimos titulares y están protegidos por la legislación española e internacional sobre propiedad intelectual e industrial.</p>
              <p>Queda prohibida la reproducción, distribución, comunicación pública o transformación de estos contenidos sin autorización expresa por escrito de Healthy Diet, conforme a la Ley de Propiedad Intelectual (Real Decreto Legislativo 1/1996, de 12 de abril).</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              11. Resolución de conflictos
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>Para cualquier controversia derivada de estos términos y condiciones, las partes se someten a la jurisdicción de los Juzgados y Tribunales de la ciudad de <strong>Valencia</strong>, con renuncia expresa a cualquier otro fuero que pudiera corresponderles, sin perjuicio de lo dispuesto en la normativa de consumidores y usuarios.</p>
              <p>De conformidad con el Reglamento (UE) 524/2013, le informamos que la Comisión Europea facilita una plataforma de resolución de litigios en línea disponible en: <a href="https://ec.europa.eu/consumers/odr" className="text-[#4A5D23] underline" target="_blank" rel="noopener noreferrer">https://ec.europa.eu/consumers/odr</a>.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              12. Legislación aplicable
            </h2>
            <div className="text-[#5C615A] leading-relaxed">
              <p>Los presentes términos y condiciones se rigen por la legislación española, en particular:</p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li>Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE)</li>
                <li>Real Decreto Legislativo 1/2007, de 16 de noviembre, Ley General para la Defensa de los Consumidores y Usuarios</li>
                <li>Reglamento (UE) 2016/679 (RGPD) y Ley Orgánica 3/2018 (LOPDGDD)</li>
                <li>Código Civil español</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              13. Modificaciones
            </h2>
            <div className="text-[#5C615A] leading-relaxed">
              <p>Healthy Diet se reserva el derecho de modificar estos términos y condiciones en cualquier momento. Las modificaciones serán publicadas en este sitio web y entrarán en vigor desde su publicación. Se recomienda al usuario revisar periódicamente estos términos.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              14. Contacto
            </h2>
            <div className="text-[#5C615A] leading-relaxed">
              <p>Para cualquier consulta sobre estos términos y condiciones, puede contactar con nosotros en:</p>
              <ul className="list-disc pl-6 space-y-1 mt-2">
                <li><strong>Email:</strong> Healthydietvalencia@gmail.com</li>
                <li><strong>Ubicación:</strong> Valencia, España</li>
              </ul>
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#4A5D23]/10 px-6 md:px-12 py-8">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#5C615A]">
            © {new Date().getFullYear()} Healthy Diet. Todos los derechos reservados.
          </p>
          <div className="flex gap-6">
            <Link to="/politica-privacidad" className="text-xs text-[#5C615A] hover:text-[#4A5D23] transition-colors">
              Política de privacidad
            </Link>
            <Link to="/" className="text-xs text-[#5C615A] hover:text-[#4A5D23] transition-colors">
              Inicio
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
