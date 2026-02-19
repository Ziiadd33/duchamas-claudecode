import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import logo from "@/assets/logo.png";

const navLinks = [{
  name: "Inicio",
  path: "/"
}, {
  name: "Servicios",
  path: "/servicios"
}, {
  name: "Catálogo",
  path: "/catalogo"
}, {
  name: "Nuestras Reformas",
  path: "/nuestras-reformas"
}, {
  name: "Sobre Nosotros",
  path: "/sobre-nosotros"
}, {
  name: "Contacto",
  path: "/contacto"
}];

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  
  useEffect(() => {
    setIsOpen(false);
  }, [location]);
  
  return <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-white/95 backdrop-blur-md shadow-elegant py-3" : "bg-transparent py-5"}`}>
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center group">
            <img 
              src={logo} 
              alt="DuchaMás" 
              className={`h-10 md:h-12 w-auto transition-all duration-300 group-hover:scale-105 ${scrolled ? "" : "brightness-0 invert"}`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-6">
            {navLinks.map(link => <Link key={link.path} to={link.path} className={`font-body text-sm font-medium transition-all duration-300 hover:text-primary ${location.pathname === link.path ? (scrolled ? "text-primary" : "text-white") : (scrolled ? "text-foreground/70 hover:text-primary" : "text-white/80 hover:text-white")}`}>
                {link.name}
              </Link>)}
          </div>

          {/* CTA Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Button variant="cta" size="lg" asChild className="hover:scale-105 transition-transform duration-300">
              <a href="tel:956977639" className="flex items-center gap-2">
                <Phone className="w-4 h-4 transition-transform duration-300 group-hover:rotate-12" />
                <span>956 97 76 39</span>
              </a>
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button className={`lg:hidden p-2 transition-transform duration-300 hover:scale-110 active:scale-95 ${scrolled ? "text-foreground" : "text-white"}`} onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
            {isOpen ? <X className="w-6 h-6 transition-transform duration-300" /> : <Menu className="w-6 h-6 transition-transform duration-300" />}
          </button>
        </nav>

        {/* Mobile Navigation */}
        <div className={`lg:hidden overflow-hidden transition-all duration-500 ${isOpen ? "max-h-[500px] opacity-100 mt-6" : "max-h-0 opacity-0"}`}>
          <div className="flex flex-col gap-4 p-6 bg-card border border-border rounded-2xl shadow-elegant">
            {navLinks.map(link => <Link key={link.path} to={link.path} className={`font-body text-base py-2 transition-colors duration-300 ${location.pathname === link.path ? "text-primary font-medium" : "text-foreground/80 hover:text-primary"}`}>
                {link.name}
              </Link>)}
            <Button variant="cta" size="lg" asChild className="mt-4">
              <a href="tel:956977639" className="flex items-center justify-center gap-2">
                <Phone className="w-4 h-4" />
                <span>956 97 76 39</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>;
};

export default Header;