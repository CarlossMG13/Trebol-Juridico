import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header.jsx";
import Footer from "@/components/Footer.jsx";

function TerminosPage() {
  return (
    <>
      <Helmet>
        <title>Términos de Servicio - Trébol Jurídico</title>
        <meta
          name="description"
          content="Términos y condiciones de servicio de Trébol Jurídico. Conozca las condiciones que rigen el uso de nuestros servicios."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="bg-secondary text-secondary-foreground py-20">
            <div className="container-custom text-center">
              <h1 className="text-white mb-6">Términos de Servicio</h1>
              <p className="text-lg text-white/80 max-w-3xl mx-auto">
                Al utilizar nuestros servicios, usted acepta los siguientes
                términos y condiciones.
              </p>
            </div>
          </section>

          <section className="section-padding">
            <div className="container-custom max-w-4xl">
              <div className="prose prose-lg max-w-none space-y-8">
                <div>
                  <h2 className="mb-4">1. Aceptación de los Términos</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Al acceder y utilizar los servicios de Trébol Jurídico, usted
                    acepta estar vinculado por estos Términos de Servicio. Si no
                    está de acuerdo con alguno de estos términos, le pedimos que
                    no utilice nuestros servicios.
                  </p>
                </div>

                <div>
                  <h2 className="mb-4">2. Descripción de los Servicios</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Trébol Jurídico ofrece servicios profesionales en las
                    siguientes áreas:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-4">
                    <li>
                      Contabilidad y asesoría fiscal para personas físicas y
                      morales.
                    </li>
                    <li>
                      Asesoría legal y consultoría jurídica en derecho
                      corporativo, laboral y civil.
                    </li>
                    <li>
                      Estudios actuariales, valuación de pasivos laborales y
                      análisis de riesgos conforme a NIF D-3.
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="mb-4">3. Obligaciones del Cliente</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    Al contratar nuestros servicios, el cliente se compromete a:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>
                      Proporcionar información veraz, completa y actualizada
                      requerida para la prestación del servicio.
                    </li>
                    <li>
                      Notificar oportunamente cualquier cambio relevante en su
                      situación fiscal, legal o financiera.
                    </li>
                    <li>
                      Cumplir con los plazos de entrega de documentación
                      acordados.
                    </li>
                    <li>
                      Realizar los pagos de honorarios en los términos
                      convenidos.
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="mb-4">4. Confidencialidad</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Trébol Jurídico se compromete a mantener la confidencialidad
                    de toda la información proporcionada por el cliente. Nuestros
                    profesionales están sujetos al secreto profesional conforme a
                    las normas éticas y legales aplicables en México.
                  </p>
                </div>

                <div>
                  <h2 className="mb-4">5. Limitación de Responsabilidad</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Trébol Jurídico ofrece asesoría profesional basada en la
                    información proporcionada por el cliente y la normatividad
                    vigente al momento de la consulta. La firma no será
                    responsable por decisiones tomadas por el cliente basadas en
                    información incompleta o incorrecta proporcionada al
                    momento de la asesoría.
                  </p>
                </div>

                <div>
                  <h2 className="mb-4">6. Honorarios y Pagos</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Los honorarios por nuestros servicios serán acordados por
                    escrito antes del inicio de cualquier trabajo. Los pagos
                    deberán realizarse conforme a lo establecido en el contrato
                    de servicios respectivo. Trébol Jurídico se reserva el
                    derecho de suspender los servicios ante el incumplimiento en
                    el pago de honorarios.
                  </p>
                </div>

                <div>
                  <h2 className="mb-4">7. Propiedad Intelectual</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Todos los informes, estudios, análisis y documentos
                    elaborados por Trébol Jurídico son de uso exclusivo del
                    cliente que los contrató. Su reproducción, distribución o
                    uso con terceros requiere autorización expresa de nuestra
                    firma.
                  </p>
                </div>

                <div>
                  <h2 className="mb-4">8. Legislación Aplicable</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Estos Términos de Servicio se rigen por las leyes de los
                    Estados Unidos Mexicanos. Cualquier controversia derivada de
                    los mismos será sometida a la jurisdicción de los tribunales
                    competentes de Boca del Río, Veracruz.
                  </p>
                </div>

                <div>
                  <h2 className="mb-4">9. Modificaciones</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Trébol Jurídico se reserva el derecho de modificar estos
                    términos en cualquier momento. Las modificaciones entrarán en
                    vigor a partir de su publicación en este sitio web.
                  </p>
                  <p className="text-muted-foreground mt-2">
                    Última actualización: enero de 2025.
                  </p>
                </div>

                <div>
                  <h2 className="mb-4">10. Contacto</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Para cualquier pregunta sobre estos términos, contáctenos:
                  </p>
                  <div className="mt-4 p-6 bg-muted rounded-xl space-y-2">
                    <p className="text-foreground font-medium">
                      Trébol Jurídico
                    </p>
                    <p className="text-muted-foreground">
                      Calle 18 de Marzo 206, Remes, Boca del Río, Veracruz,
                      94295
                    </p>
                    <a
                      href="mailto:contacto@treboljuridico.org"
                      className="text-primary hover:underline block"
                    >
                      contacto@treboljuridico.org
                    </a>
                    <a
                      href="tel:2294109813"
                      className="text-primary hover:underline block"
                    >
                      2294109813
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-border">
                  <Link
                    to="/"
                    className="text-primary hover:underline transition-colors duration-200"
                  >
                    ← Volver al Inicio
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default TerminosPage;
