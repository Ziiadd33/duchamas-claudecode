import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-foreground text-white">
      <div className="container-custom section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="inline-block mb-6">
              <img 
                src={logo} 
                alt="DuchaMás" 
                className="h-10 w-auto brightness-0 invert"
              />
            </Link>
            <p className="text-white/70 font-body leading-relaxed">
              Especialistas en cambio de bañera por ducha y reformas de baño en toda la provincia de Cádiz. 
              Transformamos tu baño en un espacio moderno y accesible.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-6">
              Enlaces Rápidos
            </h3>
            <ul className="space-y-3">
              {[
                { name: "Inicio", path: "/" },
                { name: "Servicios", path: "/servicios" },
                { name: "Catálogo", path: "/catalogo" },
                { name: "Sobre Nosotros", path: "/sobre-nosotros" },
                { name: "Nuestras Reformas", path: "/nuestras-reformas" },
                { name: "Contacto", path: "/contacto" },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-white/70 hover:text-primary hover:translate-x-1 transition-all duration-300 font-body inline-block"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-6">
              Contacto
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 group">
                <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12" />
                <div>
                  <a
                    href="tel:956977639"
                    className="text-white/70 hover:text-primary transition-all duration-300 font-body"
                  >
                    956 97 76 39
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3 group">
                <Mail className="w-5 h-5 text-primary mt-0.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <a
                  href="mailto:duchamas@gmail.com"
                  className="text-white/70 hover:text-primary transition-all duration-300 font-body"
                >
                  duchamas@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3 group">
                <MapPin className="w-5 h-5 text-primary mt-0.5 flex-shrink-0 transition-transform duration-300 group-hover:scale-110" />
                <span className="text-white/70 font-body">
                  C. Évora, 1<br />
                  11402 Jerez de la Frontera<br />
                  Cádiz
                </span>
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div>
            <h3 className="font-display text-lg font-semibold text-white mb-6">
              Horario
            </h3>
            <ul className="space-y-2 text-white/70 font-body">
              <li className="flex justify-between">
                <span>Lunes - Viernes</span>
                <span>10:00 - 13:45</span>
              </li>
              <li className="flex justify-between">
                <span>Sábado</span>
                <span className="text-primary">Cerrado</span>
              </li>
              <li className="flex justify-between">
                <span>Domingo</span>
                <span className="text-primary">Cerrado</span>
              </li>
            </ul>
            <div className="mt-6 p-4 bg-white/5 rounded-xl border border-white/10">
              <p className="text-sm text-white/80 font-body">
                Servicio en toda la provincia de Cádiz: Jerez, San Fernando, El Puerto, Chiclana, Algeciras...
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-sm font-body">
            © {new Date().getFullYear()} DUCHAMAS. Todos los derechos reservados.
          </p>
          <p className="text-white/60 text-sm font-body">
            Cambio de bañera por ducha en Cádiz | Reformas de baño
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;