import React from "react";
import { Route, Routes, BrowserRouter as Router } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import HomePage from "./pages/HomePage.jsx";
import ServiciosPage from "./pages/ServiciosPage.jsx";
import SobreNosotrosPage from "./pages/SobreNosotrosPage.jsx";
import ContactoPage from "./pages/ContactoPage.jsx";
import PrivacidadPage from "./pages/PrivacidadPage.jsx";
import TerminosPage from "./pages/TerminosPage.jsx";
import { Toaster } from "@/components/ui/sonner";

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/servicios" element={<ServiciosPage />} />
        <Route path="/nosotros" element={<SobreNosotrosPage />} />
        <Route path="/contacto" element={<ContactoPage />} />
        <Route path="/privacidad" element={<PrivacidadPage />} />
        <Route path="/terminos" element={<TerminosPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toaster />
    </Router>
  );
}

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-semibold mb-4">Página no encontrada</h2>
        <p className="text-muted-foreground mb-8">
          La página que busca no existe o ha sido movida.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-all duration-200 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-8 active:scale-[0.98]"
        >
          Volver al Inicio
        </a>
      </div>
    </div>
  );
}

export default App;
