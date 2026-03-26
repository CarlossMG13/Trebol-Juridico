import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: "Inicio", path: "/" },
    { name: "Servicios", path: "/servicios" },
    { name: "Sobre Nosotros", path: "/nosotros" },
    { name: "Contacto", path: "/contacto" },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-secondary text-secondary-foreground py-2 hidden md:block border-b border-secondary-foreground/10">
        <div className="container-custom flex justify-end space-x-6 text-sm">
          <a
            href="tel:2294109813"
            className="flex items-center hover:text-primary transition-colors duration-200"
          >
            <Phone size={14} className="mr-2" />
            2294109813
          </a>
          <a
            href="mailto:contacto@treboljuridico.org"
            className="flex items-center hover:text-primary transition-colors duration-200"
          >
            <Mail size={14} className="mr-2" />
            contacto@treboljuridico.org
          </a>
        </div>
      </div>

      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <nav className="container-custom">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2 group">
              <span className="text-2xl font-bold text-secondary">
                Trébol <span className="text-primary">Jurídico</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`relative text-sm font-medium transition-colors duration-200 ${
                    isActive(item.path)
                      ? "text-primary"
                      : "text-foreground hover:text-primary"
                  }`}
                >
                  {item.name}
                  {isActive(item.path) && (
                    <span className="absolute -bottom-[1.35rem] left-0 right-0 h-0.5 bg-primary" />
                  )}
                </Link>
              ))}
              <Button asChild className="btn-primary">
                <Link to="/contacto">Solicitar Consulta</Link>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-foreground hover:text-primary transition-colors duration-200"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-border">
              <div className="flex flex-col space-y-4">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`text-sm font-medium transition-colors duration-200 ${
                      isActive(item.path)
                        ? "text-primary"
                        : "text-foreground hover:text-primary"
                    }`}
                  >
                    {item.name}
                  </Link>
                ))}
                <div className="pt-4 border-t border-border flex flex-col space-y-3">
                  <a
                    href="tel:2294109813"
                    className="flex items-center text-sm text-muted-foreground"
                  >
                    <Phone size={16} className="mr-2 text-primary" />
                    2294109813
                  </a>
                  <a
                    href="mailto:contacto@treboljuridico.org"
                    className="flex items-center text-sm text-muted-foreground"
                  >
                    <Mail size={16} className="mr-2 text-primary" />
                    contacto@treboljuridico.org
                  </a>
                </div>
                <Button asChild className="btn-primary w-full mt-4">
                  <Link to="/contacto" onClick={() => setMobileMenuOpen(false)}>
                    Solicitar Consulta
                  </Link>
                </Button>
              </div>
            </div>
          )}
        </nav>
      </header>
    </>
  );
}

export default Header;
