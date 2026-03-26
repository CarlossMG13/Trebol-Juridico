import React from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Calculator, Scale, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header.jsx";
import Footer from "@/components/Footer.jsx";

function HomePage() {
  const pillars = [
    {
      icon: Calculator,
      title: "Contabilidad",
      description:
        "Servicios contables integrales y asesoría fiscal para optimizar sus recursos financieros.",
    },
    {
      icon: Scale,
      title: "Asesoría Legal",
      description:
        "Consultoría jurídica especializada para proteger sus intereses y garantizar el cumplimiento normativo.",
    },
    {
      icon: TrendingUp,
      title: "Estudios Actuariales",
      description:
        "Análisis actuariales precisos para la gestión de riesgos y planificación financiera a largo plazo.",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Trébol Jurídico - Contadores, Abogados y Actuarios</title>
        <meta
          name="description"
          content="Expertos en contabilidad, asesoría legal y estudios actuariales. Soluciones profesionales para empresas y particulares en México."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        {/* Hero Section */}
        <section className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1697638164340-6c5fc558bdf2"
              alt="Oficina profesional de Trébol Jurídico"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/95 via-secondary/90 to-secondary/85" />
          </div>

          {/* Hero Content */}
          <div className="relative z-10 container-custom text-center text-white">
            <motion.div
              initial={{
                opacity: 0,
                y: 30,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.8,
              }}
            >
              <h1 className="text-white mb-6">Trébol Jurídico</h1>
              <p className="text-xl md:text-2xl text-white/90 mb-4 font-medium">
                Contadores, Abogados y Actuarios
              </p>
              <p className="text-lg md:text-xl text-white/80 max-w-3xl mx-auto mb-8 leading-relaxed">
                Brindamos soluciones integrales en contabilidad, asesoría legal
                y estudios actuariales con más de 6 años de experiencia en el
                mercado mexicano.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="btn-primary text-base">
                  <Link to="/contacto">
                    Solicitar Consulta
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="bg-white/10 text-white border-white/30 hover:bg-white/20 transition-all duration-200"
                >
                  <Link to="/servicios">Conocer Servicios</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Three Pillars Section */}
        <section className="section-padding bg-muted">
          <div className="container-custom">
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
              }}
              className="text-center mb-16"
            >
              <h2 className="mb-4">Nuestros Pilares de Servicio</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Combinamos experiencia multidisciplinaria para ofrecer
                soluciones completas y personalizadas.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {pillars.map((pillar, index) => (
                <motion.div
                  key={pillar.title}
                  initial={{
                    opacity: 0,
                    y: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.1,
                  }}
                  className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                    <pillar.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl mb-3">{pillar.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {pillar.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="section-padding bg-secondary text-secondary-foreground">
          <div className="container-custom text-center">
            <motion.div
              initial={{
                opacity: 0,
                y: 20,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.6,
              }}
            >
              <h2 className="text-white mb-6">¿Listo para comenzar?</h2>
              <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
                Agende una consulta gratuita con nuestros expertos y descubra
                cómo podemos ayudarle a alcanzar sus objetivos.
              </p>
              <Button asChild size="lg" className="btn-primary text-base">
                <Link to="/contacto">
                  Contactar Ahora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </motion.div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
}

export default HomePage;
