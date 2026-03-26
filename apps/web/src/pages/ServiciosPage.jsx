import React from "react";
import { Helmet } from "react-helmet-async";
import { Calculator, Scale, TrendingUp } from "lucide-react";
import Header from "@/components/Header.jsx";
import Footer from "@/components/Footer.jsx";
import ServiceCard from "@/components/ServiceCard.jsx";

function ServiciosPage() {
  const services = [
    {
      icon: Calculator,
      title: "Contabilidad y Asesoría Fiscal",
      description:
        "Ofrecemos servicios contables completos y asesoría fiscal estratégica para optimizar la carga tributaria de su empresa mientras garantizamos el cumplimiento de todas las obligaciones fiscales.",
      benefits: [
        "Registro y control contable mensual",
        "Declaraciones fiscales federales y estatales",
        "Planeación fiscal para reducción de impuestos",
        "Auditorías internas y externas",
        "Asesoría en fusiones y adquisiciones",
      ],
    },
    {
      icon: Scale,
      title: "Asesoría Legal y Consultoría Jurídica",
      description:
        "Brindamos consultoría jurídica integral en derecho corporativo, laboral, mercantil y civil. Nuestro equipo de abogados especializados protege sus intereses y garantiza el cumplimiento normativo.",
      benefits: [
        "Constitución y reestructuración de sociedades",
        "Contratos comerciales y acuerdos corporativos",
        "Asesoría laboral y relaciones industriales",
        "Resolución de conflictos y litigios",
        "Cumplimiento regulatorio y normativo",
      ],
    },
    {
      icon: TrendingUp,
      title: "Estudios Actuariales",
      description:
        "Nuestra especialidad en estudios actuariales proporciona análisis precisos para la gestión de riesgos, valuación de pasivos laborales y planificación financiera a largo plazo, cumpliendo con las normas NIF D-3 y otras regulaciones aplicables.",
      benefits: [
        "Valuación de obligaciones laborales (PTU, prima de antigüedad)",
        "Estudios actuariales para pensiones y jubilaciones",
        "Análisis de riesgos y reservas técnicas",
        "Cumplimiento de NIF D-3 y normativa vigente",
        "Proyecciones financieras y análisis de sensibilidad",
      ],
    },
  ];

  return (
    <>
      <Helmet>
        <title>Servicios - Trébol Jurídico</title>
        <meta
          name="description"
          content="Servicios profesionales de contabilidad, asesoría legal y estudios actuariales. Soluciones integrales para empresas y particulares."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-secondary text-secondary-foreground py-20">
            <div className="container-custom text-center">
              <h1 className="text-white mb-6">Nuestros Servicios</h1>
              <p className="text-lg text-white/80 max-w-3xl mx-auto">
                Soluciones profesionales diseñadas para satisfacer las
                necesidades específicas de su empresa o proyecto personal.
              </p>
            </div>
          </section>

          {/* Services Section */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="space-y-12">
                {services.map((service, index) => (
                  <ServiceCard
                    key={service.title}
                    icon={service.icon}
                    title={service.title}
                    description={service.description}
                    benefits={service.benefits}
                    index={index}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* CTA Section */}
          <section className="section-padding bg-muted">
            <div className="container-custom text-center">
              <h2 className="mb-6">¿Necesita más información?</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Nuestro equipo está listo para atender sus consultas y diseñar
                una solución personalizada para sus necesidades.
              </p>
              <a
                href="/contacto"
                className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-all duration-200 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 active:scale-[0.98]"
              >
                Solicitar Consulta
              </a>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default ServiciosPage;
