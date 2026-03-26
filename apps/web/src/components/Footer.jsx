import React from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-secondary text-secondary-foreground">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company Info */}
          <div>
            <span className="text-2xl font-bold">
              Trébol <span className="text-primary">Jurídico</span>
            </span>
            <p className="mt-4 text-sm text-secondary-foreground/80 leading-relaxed">
              Expertos en contabilidad, asesoría legal y estudios actuariales.
              Brindamos soluciones profesionales para empresas y particulares.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <span className="text-lg font-semibold mb-4 block">
              Enlaces Rápidos
            </span>
            <div className="flex flex-col space-y-2">
              <Link
                to="/"
                className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors duration-200"
              >
                Inicio
              </Link>
              <Link
                to="/servicios"
                className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors duration-200"
              >
                Servicios
              </Link>
              <Link
                to="/nosotros"
                className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors duration-200"
              >
                Sobre Nosotros
              </Link>
              <Link
                to="/contacto"
                className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors duration-200"
              >
                Contacto
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <span className="text-lg font-semibold mb-4 block">Contacto</span>
            <div className="flex flex-col space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin size={18} className="text-primary mt-1 flex-shrink-0" />
                <span className="text-sm text-secondary-foreground/80">
                  Calle 18 de Marzo 206, Remes
                  <br />
                  Boca del Río, Veracruz, 94295
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-primary flex-shrink-0" />
                <a
                  href="tel:2294109813"
                  className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors duration-200"
                >
                  2294109813
                </a>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-primary flex-shrink-0" />
                <a
                  href="mailto:contacto@treboljuridico.org"
                  className="text-sm text-secondary-foreground/80 hover:text-primary transition-colors duration-200"
                >
                  contacto@treboljuridico.org
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-secondary-foreground/20">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-secondary-foreground/60">
              © {currentYear} Trébol Jurídico. Todos los derechos reservados.
            </p>
            <div className="flex space-x-6">
              <Link
                to="/privacidad"
                className="text-sm text-secondary-foreground/60 hover:text-primary transition-colors duration-200"
              >
                Política de Privacidad
              </Link>
              <Link
                to="/terminos"
                className="text-sm text-secondary-foreground/60 hover:text-primary transition-colors duration-200"
              >
                Términos de Servicio
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
