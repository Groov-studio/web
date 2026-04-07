import { Leaf, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function PrivacyPolicy() {
  return (
    <div data-testid="privacy-policy-page" className="min-h-screen bg-[#FAF9F6]">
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
          Política de Privacidad
        </h1>
        <p className="text-sm text-[#5C615A] mb-12">
          Última actualización: {new Date().toLocaleDateString("es-ES", { day: "numeric", month: "long", year: "numeric" })}
        </p>

        <div className="prose prose-lg max-w-none space-y-8 text-[#2B2F2A]">
          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              1. Responsable del tratamiento
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>En cumplimiento del Reglamento (UE) 2016/679 del Parlamento Europeo y del Consejo, de 27 de abril de 2016, relativo a la protección de las personas físicas en lo que respecta al tratamiento de datos personales (RGPD), y de la Ley Orgánica 3/2018, de 5 de diciembre, de Protección de Datos Personales y garantía de los derechos digitales (LOPDGDD), le informamos de lo siguiente:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Responsable:</strong> Healthy Diet, S.L.</li>
                <li><strong>Domicilio social:</strong> Valencia, España</li>
                <li><strong>Email de contacto:</strong> Healthydietvalencia@gmail.com</li>
                <li><strong>Finalidad:</strong> Gestión de servicios de coaching nutricional y comunicación con clientes potenciales</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              2. Datos que recopilamos
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>A través de esta web recopilamos los siguientes datos personales:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Datos identificativos:</strong> nombre y apellidos</li>
                <li><strong>Datos de contacto:</strong> dirección de correo electrónico y número de teléfono</li>
                <li><strong>Datos de salud (categoría especial):</strong> información nutricional y de hábitos alimentarios proporcionada voluntariamente durante las sesiones de coaching</li>
                <li><strong>Datos de navegación:</strong> dirección IP, tipo de navegador y datos de uso del sitio web</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              3. Finalidad del tratamiento
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>Sus datos personales serán tratados para las siguientes finalidades:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li>Gestión de citas y reservas de sesiones de valoración y coaching nutricional</li>
                <li>Prestación de los servicios de coaching nutricional contratados</li>
                <li>Comunicación con el usuario para seguimiento de los programas contratados</li>
                <li>Envío de información comercial relacionada con nuestros servicios (solo con consentimiento previo)</li>
                <li>Gestión administrativa y facturación</li>
                <li>Cumplimiento de obligaciones legales</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              4. Base jurídica del tratamiento
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>La base legal para el tratamiento de sus datos es:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Consentimiento del interesado</strong> (art. 6.1.a RGPD): al completar los formularios de contacto o reserva de citas</li>
                <li><strong>Ejecución de un contrato</strong> (art. 6.1.b RGPD): para la prestación de los servicios de coaching nutricional contratados</li>
                <li><strong>Consentimiento explícito</strong> (art. 9.2.a RGPD): para el tratamiento de datos relativos a salud, proporcionados voluntariamente por el usuario</li>
                <li><strong>Interés legítimo</strong> (art. 6.1.f RGPD): para el mantenimiento de la relación comercial y mejora de nuestros servicios</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              5. Conservación de datos
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>Los datos personales se conservarán durante los siguientes plazos:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Datos de contacto y leads:</strong> mientras exista interés legítimo o hasta que el interesado solicite su supresión</li>
                <li><strong>Datos de clientes:</strong> durante la vigencia de la relación contractual y posteriormente durante los plazos legalmente establecidos (5 años para obligaciones fiscales según la Ley General Tributaria)</li>
                <li><strong>Datos de salud:</strong> durante la vigencia del programa contratado y hasta 2 años después de su finalización, salvo obligación legal de conservación superior</li>
              </ul>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              6. Derechos del interesado
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>De conformidad con el RGPD y la LOPDGDD, usted tiene derecho a:</p>
              <ul className="list-disc pl-6 space-y-1">
                <li><strong>Acceso:</strong> obtener confirmación de si se están tratando sus datos y acceder a los mismos</li>
                <li><strong>Rectificación:</strong> solicitar la corrección de datos inexactos</li>
                <li><strong>Supresión:</strong> solicitar la eliminación de sus datos cuando ya no sean necesarios</li>
                <li><strong>Limitación del tratamiento:</strong> solicitar la restricción del tratamiento en determinadas circunstancias</li>
                <li><strong>Portabilidad:</strong> recibir sus datos en un formato estructurado y de uso común</li>
                <li><strong>Oposición:</strong> oponerse al tratamiento de sus datos en determinadas circunstancias</li>
              </ul>
              <p>Para ejercer estos derechos, puede contactar con nosotros en <strong>Healthydietvalencia@gmail.com</strong> adjuntando copia de su DNI o documento identificativo equivalente.</p>
              <p>Asimismo, tiene derecho a presentar una reclamación ante la <strong>Agencia Española de Protección de Datos (AEPD)</strong> en <a href="https://www.aepd.es" className="text-[#4A5D23] underline" target="_blank" rel="noopener noreferrer">www.aepd.es</a>.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              7. Destinatarios de los datos
            </h2>
            <div className="text-[#5C615A] leading-relaxed space-y-2">
              <p>Sus datos personales no serán cedidos a terceros salvo obligación legal. No se realizan transferencias internacionales de datos fuera del Espacio Económico Europeo.</p>
              <p>Los proveedores de servicios tecnológicos que pudieran tener acceso a sus datos actúan como encargados del tratamiento con las debidas garantías contractuales conforme al artículo 28 del RGPD.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              8. Medidas de seguridad
            </h2>
            <div className="text-[#5C615A] leading-relaxed">
              <p>Healthy Diet ha adoptado las medidas técnicas y organizativas adecuadas para garantizar la seguridad de sus datos personales y evitar su alteración, pérdida, tratamiento o acceso no autorizado, conforme al estado de la tecnología y la naturaleza de los datos almacenados, según lo establecido en el artículo 32 del RGPD.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              9. Cookies
            </h2>
            <div className="text-[#5C615A] leading-relaxed">
              <p>Este sitio web utiliza cookies técnicas necesarias para el correcto funcionamiento de la plataforma. Para más información sobre el uso de cookies, puede consultar nuestra política de cookies detallada. En cumplimiento de la Ley 34/2002, de 11 de julio, de Servicios de la Sociedad de la Información y de Comercio Electrónico (LSSI-CE), le informamos del uso de estas cookies al acceder al sitio web.</p>
            </div>
          </section>

          <section>
            <h2 className="font-['Outfit'] text-2xl font-medium text-[#2B2F2A] mb-3">
              10. Modificaciones
            </h2>
            <div className="text-[#5C615A] leading-relaxed">
              <p>Healthy Diet se reserva el derecho a modificar la presente Política de Privacidad para adaptarla a novedades legislativas o jurisprudenciales, así como a prácticas de la industria. En dichos supuestos, se anunciará en esta página los cambios introducidos con razonable antelación a su puesta en práctica.</p>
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
            <Link to="/terminos-condiciones" className="text-xs text-[#5C615A] hover:text-[#4A5D23] transition-colors">
              Términos y condiciones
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
