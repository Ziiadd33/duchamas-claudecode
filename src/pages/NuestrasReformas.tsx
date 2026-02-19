import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Phone, MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import heroImage from "@/assets/hero-main.jpg";
import reformaImage from "@/assets/reforma-nueva.jpg";

const projects = [
  { id: 1, image: reformaImage, title: "Cambio de Bañera por Ducha", location: "Jerez de la Frontera", category: "Cambio Bañera", description: "Transformación completa de bañera antigua a ducha moderna con plato extraplano y mampara de cristal." },
  { id: 2, image: reformaImage, title: "Reforma de Baño Completa", location: "El Puerto de Santa María", category: "Reforma Completa", description: "Renovación integral del baño con nuevos revestimientos, sanitarios y grifería de diseño." },
  { id: 3, image: reformaImage, title: "Ducha Adaptada", location: "San Fernando", category: "Ducha Adaptada", description: "Instalación de ducha accesible con asiento abatible, barras de apoyo y suelo antideslizante." },
  { id: 4, image: reformaImage, title: "Ducha con Columna Hidromasaje", location: "Chiclana de la Frontera", category: "Cambio Bañera", description: "Cambio de bañera por ducha con columna de hidromasaje y efecto lluvia." },
  { id: 5, image: reformaImage, title: "Baño Moderno Minimalista", location: "Algeciras", category: "Reforma Completa", description: "Diseño minimalista con tonos blancos y grises, mueble suspendido y espejo con luz LED." },
  { id: 6, image: reformaImage, title: "Ducha para Mayores", location: "Cádiz Capital", category: "Ducha Adaptada", description: "Adaptación del baño para persona mayor con todos los elementos de seguridad necesarios." },
];

const categories = ["Todos", "Cambio Bañera", "Reforma Completa", "Ducha Adaptada"];

const NuestrasReformas = () => {
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);

  const filteredProjects = activeCategory === "Todos" ? projects : projects.filter((p) => p.category === activeCategory);

  return (
    <Layout>
      <Helmet>
        <title>Galería de Reformas de Baño en Cádiz | DUCHAMAS</title>
        <meta name="description" content="Galería de trabajos de DUCHAMAS: cambio de bañera por ducha, reformas de baño y duchas adaptadas en Cádiz, Jerez, San Fernando, El Puerto y más." />
      </Helmet>

      <section className="relative pt-32 pb-36 md:pt-40 md:pb-36">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Galería de reformas de baño en Cádiz" className="w-full h-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="container-custom relative z-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">Nuestras <span className="text-gradient">Reformas</span></h1>
          <p className="text-lg text-white/80 max-w-2xl font-body animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            Explora nuestra galería de cambios de bañera por ducha y reformas de baño en Cádiz.
          </p>
        </div>
        
        {/* Floating filter buttons */}
        <div className="absolute bottom-4 md:bottom-6 left-0 right-0 z-10 px-2">
          <div className="container-custom">
            <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
              {categories.map((category) => (
                <button 
                  key={category} 
                  onClick={() => setActiveCategory(category)} 
                  className={`px-3 py-1.5 md:px-6 md:py-2 rounded-full font-body text-xs md:text-sm transition-all duration-300 hover:scale-105 backdrop-blur-md shadow-lg ${
                    activeCategory === category 
                      ? "bg-primary text-white" 
                      : "bg-white/20 text-white border border-white/30 hover:bg-white/30"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
            {filteredProjects.map((project, index) => (
              <ScrollReveal key={project.id} animation="fade-up" delay={index * 0.1}>
                <div className="group relative isolate overflow-hidden rounded-xl md:rounded-2xl cursor-pointer card-hover shadow-elegant" onClick={() => setSelectedProject(project)}>
                  <img src={project.image} alt={project.title} className="w-full h-40 md:h-72 object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80" />
                  <div className="absolute bottom-0 left-0 right-0 p-3 md:p-6">
                    <span className="inline-block px-2 py-0.5 md:px-3 md:py-1 bg-white/20 backdrop-blur-sm text-white text-[10px] md:text-xs font-body rounded-full mb-1 md:mb-2">{project.category}</span>
                    <h3 className="font-display text-sm md:text-xl font-semibold text-white line-clamp-2">{project.title}</h3>
                    <p className="text-white/80 font-body text-xs md:text-sm hidden md:block">{project.location}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/90 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedProject(null)}>
          <div className="bg-card border border-border rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <div className="relative">
              <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-64 md:h-96 object-cover rounded-t-2xl" />
              <button onClick={() => setSelectedProject(null)} className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/80 flex items-center justify-center text-foreground hover:bg-white transition-all duration-300 hover:scale-110 hover:rotate-90">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-8">
              <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-body rounded-full mb-3">{selectedProject.category}</span>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-2">{selectedProject.title}</h2>
              <p className="text-primary font-body mb-4">{selectedProject.location}</p>
              <p className="text-muted-foreground font-body leading-relaxed mb-8">{selectedProject.description}</p>
              <div className="flex flex-wrap gap-3">
                <Button variant="cta" asChild><a href="tel:956977639"><Phone className="w-4 h-4" /> Solicitar presupuesto similar</a></Button>
                <Button variant="whatsapp" asChild><a href="https://wa.me/34956977639" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4" /> WhatsApp</a></Button>
              </div>
            </div>
          </div>
        </div>
      )}

      <section className="section-padding bg-primary-gradient">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">¿Te gusta lo que ves?</h2>
          <p className="text-white/80 font-body mb-8 max-w-2xl mx-auto">Podemos hacer lo mismo por tu baño. Contacta con nosotros y cuéntanos tu proyecto.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl" asChild className="bg-white text-primary hover:bg-white/90"><a href="tel:956977639"><Phone className="w-5 h-5" /> 956 97 76 39</a></Button>
            <Button variant="whatsapp" size="xl" asChild><a href="https://wa.me/34956977639" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-5 h-5" /> WhatsApp</a></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default NuestrasReformas;