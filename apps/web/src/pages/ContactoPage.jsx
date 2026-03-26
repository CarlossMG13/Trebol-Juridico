import React from "react";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import Header from "@/components/Header.jsx";
import Footer from "@/components/Footer.jsx";
import ContactForm from "@/components/ContactForm.jsx";

function ContactoPage() {
  const contactInfo = [
    {
      icon: MapPin,
      title: "Dirección",
      content: "Calle 18 de Marzo 206, Remes\nBoca del Río, Veracruz, 94295",
    },
    {
      icon: Phone,
      title: "Teléfono",
      content: "2294109813",
      link: "tel:2294109813",
    },
    {
      icon: Mail,
      title: "Correo Electrónico",
      content: "contacto@treboljuridico.org",
      link: "mailto:contacto@treboljuridico.org",
    },
    {
      icon: Clock,
      title: "Horario de Atención",
      content: "Lunes a Viernes: 9:00 - 18:00\nSábados: 9:00 - 14:00",
    },
  ];

  return (
    <>
      <Helmet>
        <title>Contacto - Trébol Jurídico</title>
        <meta
          name="description"
          content="Contáctenos para una consulta gratuita. Estamos ubicados en Boca del Río, Veracruz y listos para atender sus necesidades profesionales."
        />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Hero Section */}
          <section className="bg-secondary text-secondary-foreground py-20">
            <div className="container-custom text-center">
              <h1 className="text-white mb-6">Contáctenos</h1>
              <p className="text-lg text-white/80 max-w-3xl mx-auto">
                Estamos aquí para atender sus consultas y brindarle la asesoría
                profesional que necesita.
              </p>
            </div>
          </section>

          {/* Contact Section */}
          <section className="section-padding">
            <div className="container-custom">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Contact Form */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="mb-6">Envíenos un Mensaje</h2>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    Complete el formulario y nos pondremos en contacto con usted
                    a la brevedad posible.
                  </p>
                  <ContactForm />
                </motion.div>

                {/* Contact Information */}
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="mb-6">Información de Contacto</h2>
                  <p className="text-muted-foreground mb-8 leading-relaxed">
                    También puede comunicarse directamente con nosotros a través
                    de los siguientes medios:
                  </p>

                  <div className="space-y-6">
                    {contactInfo.map((info, index) => (
                      <motion.div
                        key={info.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 }}
                        className="flex items-start space-x-4 p-6 bg-muted rounded-xl"
                      >
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <info.icon className="w-6 h-6 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold mb-2">
                            {info.title}
                          </h3>
                          {info.link ? (
                            <a
                              href={info.link}
                              className="text-muted-foreground hover:text-primary transition-colors duration-200 whitespace-pre-line"
                            >
                              {info.content}
                            </a>
                          ) : (
                            <p className="text-muted-foreground whitespace-pre-line">
                              {info.content}
                            </p>
                          )}
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  <div className="mt-8 p-6 bg-primary/5 rounded-xl border border-primary/20">
                    <h3 className="text-lg font-semibold mb-3">
                      Consulta Gratuita
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Ofrecemos una primera consulta sin costo para evaluar sus
                      necesidades y diseñar la mejor estrategia para su caso.
                    </p>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Map Section (Placeholder) */}
          <section className="section-padding bg-muted">
            <div className="container-custom">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-center mb-8">Nuestra Ubicación</h2>
                <div className="bg-card rounded-2xl shadow-lg overflow-hidden h-96">
                  <iframe
                    title="Ubicación de Trébol Jurídico"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3769.4836!2d-96.1126!3d19.0921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sCalle+18+de+Marzo+206%2C+Remes%2C+Boca+del+R%C3%ADo%2C+Ver.+94295!5e0!3m2!1ses!2smx!4v1700000000000!5m2!1ses!2smx&q=Calle+18+de+Marzo+206,+Remes,+Boca+del+Rio,+Veracruz,+94295,+Mexico"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        <Footer />
      </div>
    </>
  );
}

export default ContactoPage;
