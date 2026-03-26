import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import Header from "@/components/Header.jsx";
import Footer from "@/components/Footer.jsx";

function PrivacidadPage() {
  return (
    <>
      <Helmet>
        <title>Política de Privacidad - Trébol Jurídico</title>
        <meta
          name="description"
          content="Política de privacidad de Trébol Jurídico. Conozca cómo recopilamos, usamos y protegemos su información personal."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          <section className="bg-secondary text-secondary-foreground py-20">
            <div className="container-custom text-center">
              <h1 className="text-white mb-6">Política de Privacidad</h1>
              <p className="text-lg text-white/80 max-w-3xl mx-auto">
                Su privacidad es importante para nosotros. Esta política describe
                cómo manejamos su información.
              </p>
            </div>
          </section>

          <section className="section-padding">
            <div className="container-custom max-w-4xl">
              <div className="prose prose-lg max-w-none space-y-8">
                <div>
                  <h2 className="mb-4">1. Información que Recopilamos</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Trébol Jurídico recopila información personal que usted nos
                    proporciona voluntariamente al contactarnos a través de
                    nuestro formulario de contacto, incluyendo: nombre completo,
                    correo electrónico, número de teléfono y el motivo de su
                    consulta.
                  </p>
                </div>

                <div>
                  <h2 className="mb-4">2. Uso de la Información</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    La información recopilada es utilizada exclusivamente para:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>Responder a sus consultas y solicitudes de servicio.</li>
                    <li>Brindarle información sobre nuestros servicios.</li>
                    <li>Mejorar la calidad de nuestros servicios.</li>
                    <li>
                      Cumplir con obligaciones legales y regulatorias aplicables.
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="mb-4">3. Protección de su Información</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Implementamos medidas de seguridad técnicas y organizativas
                    para proteger su información personal contra acceso no
                    autorizado, pérdida, alteración o divulgación. Su información
                    no es vendida, alquilada ni compartida con terceros sin su
                    consentimiento expreso, salvo que sea requerido por ley.
                  </p>
                </div>

                <div>
                  <h2 className="mb-4">4. Cookies</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Nuestro sitio web puede utilizar cookies para mejorar su
                    experiencia de navegación. Puede configurar su navegador para
                    rechazar cookies, aunque esto podría afectar la
                    funcionalidad del sitio.
                  </p>
                </div>

                <div>
                  <h2 className="mb-4">5. Sus Derechos</h2>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    De conformidad con la Ley Federal de Protección de Datos
                    Personales en Posesión de los Particulares (LFPDPPP), usted
                    tiene derecho a:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                    <li>
                      <strong>Acceso:</strong> Conocer qué datos personales
                      tenemos sobre usted.
                    </li>
                    <li>
                      <strong>Rectificación:</strong> Solicitar la corrección de
                      datos inexactos.
                    </li>
                    <li>
                      <strong>Cancelación:</strong> Solicitar la eliminación de
                      sus datos.
                    </li>
                    <li>
                      <strong>Oposición:</strong> Oponerse al tratamiento de sus
                      datos.
                    </li>
                  </ul>
                </div>

                <div>
                  <h2 className="mb-4">6. Contacto</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Para ejercer sus derechos o resolver dudas sobre esta
                    política, puede contactarnos en:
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

                <div>
                  <h2 className="mb-4">7. Cambios a esta Política</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Nos reservamos el derecho de actualizar esta política en
                    cualquier momento. Los cambios serán publicados en esta
                    página con la fecha de última actualización.
                  </p>
                  <p className="text-muted-foreground mt-2">
                    Última actualización: enero de 2025.
                  </p>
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

export default PrivacidadPage;
