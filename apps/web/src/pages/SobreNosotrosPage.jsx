import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Award, Users, Target, Briefcase } from "lucide-react";
import Header from "@/components/Header.jsx";
import Footer from "@/components/Footer.jsx";

function SobreNosotrosPage() {
  const stats = [
    {
      icon: Award,
      value: "6+",
      label: "Años de experiencia",
    },
    {
      icon: Users,
      value: "200+",
      label: "Clientes satisfechos",
    },
    {
      icon: Briefcase,
      value: "500+",
      label: "Proyectos completados",
    },
    {
      icon: Target,
      value: "98%",
      label: "Tasa de éxito",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Sobre Nosotros - Trébol Jurídico</title>
        <meta
          name="description"
          content="Conoce a Trébol Jurídico, firma líder en contabilidad, asesoría legal y estudios actuariales con más de 6 años de experiencia en México."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-secondary text-secondary-foreground py-20">
            <div className="container-custom text-center">
              <h1 className="text-white mb-6">Sobre Nosotros</h1>
              <p className="text-lg text-white/80 max-w-3xl mx-auto">
                Una firma comprometida con la excelencia y el servicio
                personalizado desde 2020.
              </p>
            </div>
          </section>

          {/* Company Story */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{
                    opacity: 0,
                    x: -20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.6,
                  }}
                >
                  <h2 className="mb-6">Nuestra Historia</h2>
                  <div className="space-y-4 text-muted-foreground leading-relaxed">
                    <p>
                      Trébol Jurídico nació en 2020 con la visión de ofrecer
                      servicios profesionales integrales que combinaran la
                      experiencia en contabilidad, derecho y actuaría bajo un
                      mismo techo.
                    </p>
                    <p>
                      A lo largo de más de 6 años, hemos crecido junto a
                      nuestros clientes, adaptándonos a los cambios del entorno
                      empresarial y regulatorio mexicano, siempre manteniendo
                      nuestro compromiso con la calidad y la ética profesional.
                    </p>
                    <p>
                      Nos especializamos fuertemente en{" "}
                      <strong>Estudios Actuariales</strong>, brindando análisis
                      precisos para la gestión de riesgos, valuación de pasivos
                      laborales y planificación financiera a largo plazo,
                      cumpliendo con las normas NIF D-3 y otras regulaciones
                      aplicables.
                    </p>
                    <p>
                      Hoy, somos reconocidos como una firma de confianza que
                      brinda soluciones personalizadas a empresas de diversos
                      sectores, desde startups hasta corporativos consolidados.
                    </p>
                  </div>
                </motion.div>

                <motion.div
                  initial={{
                    opacity: 0,
                    x: 20,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    duration: 0.6,
                  }}
                  className="relative"
                >
                  <img
                    src="https://images.unsplash.com/flagged/photo-1551135049-83f3419ef05c"
                    alt="Equipo profesional de Trébol Jurídico en reunión de trabajo"
                    className="rounded-2xl shadow-lg w-full h-auto"
                  />
                </motion.div>
              </div>
            </div>
          </section>

          {/* Mission & Vision */}
          <section className="section-padding bg-muted">
            <div className="container-custom">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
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
                    duration: 0.5,
                  }}
                  className="bg-card rounded-2xl p-8 shadow-lg"
                >
                  <h3 className="text-2xl mb-4">Misión</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Brindar servicios profesionales de excelencia en
                    contabilidad, asesoría legal y estudios actuariales,
                    generando valor agregado a nuestros clientes mediante
                    soluciones innovadoras, éticas y personalizadas que impulsen
                    su crecimiento y cumplimiento normativo.
                  </p>
                </motion.div>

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
                    duration: 0.5,
                    delay: 0.1,
                  }}
                  className="bg-card rounded-2xl p-8 shadow-lg"
                >
                  <h3 className="text-2xl mb-4">Visión</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Ser la firma líder en México reconocida por la integración
                    de servicios multidisciplinarios de alta calidad, siendo el
                    socio estratégico de confianza para empresas que buscan
                    excelencia profesional y resultados sostenibles.
                  </p>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Stats Section */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {stats.map((stat, index) => (
                  <motion.div
                    key={stat.label}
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
                    className="text-center"
                  >
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <stat.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div
                      className="text-4xl font-bold text-primary mb-2"
                      style={{
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {stat.value}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default SobreNosotrosPage;
