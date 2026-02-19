import { useEffect, useLayoutEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import Index from "./pages/Index";
import Servicios from "./pages/Servicios";
import SobreNosotros from "./pages/SobreNosotros";
import NuestrasReformas from "./pages/NuestrasReformas";
import Catalogo from "./pages/Catalogo";
import ProductoDetalle from "./pages/ProductoDetalle";
import Contacto from "./pages/Contacto";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Admin from "./pages/Admin";
import ProtectedRoute from "./components/ProtectedRoute";

const queryClient = new QueryClient();

// Componente para asegurar que cada nueva ruta empieza ARRIBA
const ScrollToTop = () => {
  const location = useLocation();

  useLayoutEffect(() => {
    // Scroll instantáneo SIN animación
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [location.pathname]);

  return null;
};

const AppContent = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Crear overlay si no existe
  useEffect(() => {
    let overlay = document.getElementById("page-transition");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "page-transition";
      Object.assign(overlay.style, {
        position: "fixed",
        inset: "0",
        width: "100%",
        height: "100%",
        background: "black",
        opacity: "0",
        pointerEvents: "none",
        transition: "opacity 0.7s ease",
        zIndex: "9999",
      });
      document.body.appendChild(overlay);
    }
  }, []);

  // Manejador global de clics para enlaces → fade-out + navegación
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest("a") as HTMLAnchorElement | null;

      if (!anchor) return;

      const href = anchor.getAttribute("href") ?? "";

      // enlaces externos o anclas
      if (!href || href.startsWith("http") || href.startsWith("#") || anchor.target === "_blank") return;

      // misma ruta
      if (href === window.location.pathname || href === window.location.pathname + "/") return;

      // navegación interna
      e.preventDefault();

      const ov = document.getElementById("page-transition");
      if (!ov) {
        navigate(href);
        return;
      }

      // empezar fade-out
      ov.style.pointerEvents = "auto";
      ov.style.opacity = "1";

      // esperar a que esté negro del todo
      setTimeout(() => {
        // subir ARRIBA (ya está todo negro → no se ve nada)
        window.scrollTo(0, 0);
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;

        // cambiar de página
        navigate(href);
      }, 700); // mismo tiempo que el transition del overlay
    };

    document.addEventListener("click", handler, { capture: true });
    return () => document.removeEventListener("click", handler, { capture: true });
  }, [navigate]);

  // Fade-in después de cambiar de ruta
  useEffect(() => {
    const ov = document.getElementById("page-transition");
    if (!ov) return;

    setTimeout(() => {
      ov.style.opacity = "0";
      ov.style.pointerEvents = "none";
    }, 50);
  }, [location.pathname]);

  return (
    <>
      {/* Overlay */}
      <div
        id="page-transition"
        style={{
          position: "fixed",
          inset: 0,
          background: "black",
          opacity: 0,
          pointerEvents: "none",
          transition: "opacity 0.7s ease",
          zIndex: 9999,
        }}
      />

      {/* ScrollToTop garantiza que cada ruta arranca arriba */}
      <ScrollToTop />

      <main>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/sobre-nosotros" element={<SobreNosotros />} />
          <Route path="/nuestras-reformas" element={<NuestrasReformas />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/catalogo/:slug" element={<ProductoDetalle />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/login" element={<Login />} />
          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <Admin />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <HelmetProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AppContent />
        </BrowserRouter>
      </TooltipProvider>
    </HelmetProvider>
  </QueryClientProvider>
);

export default App;
