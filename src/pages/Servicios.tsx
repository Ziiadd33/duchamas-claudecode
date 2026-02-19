import { Helmet } from "react-helmet-async";
import { Phone, MessageCircle, Bath, Droplets, Shield, Clock, Wrench, Accessibility, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import heroImage from "@/assets/hero-main.jpg";

const services = [
  { icon: Bath, title: "Cambio de Bañera por Ducha", description: "Transformamos tu bañera antigua en una ducha moderna, segura y accesible. Instalación en 24 horas con mínimas molestias.", features: ["Platos de ducha antideslizantes", "Mamparas a medida", "Grifería de diseño", "Instalación en 24h"] },
  { icon: Droplets, title: "Reformas de Baño Completas", description: "Renovación integral de tu baño con los mejores materiales. Diseño personalizado adaptado a tus necesidades.", features: ["Diseño personalizado", "Revestimientos modernos", "Sanitarios de calidad", "Iluminación LED"] },
  { icon: Accessibility, title: "Duchas Adaptadas", description: "Soluciones accesibles para personas mayores o con movilidad reducida. Seguridad y confort.", features: ["Asientos abatibles", "Barras de apoyo", "Suelos antideslizantes", "Sin barreras"] },
  { icon: Clock, title: "Instalación Express", description: "Cambio de bañera por ducha en un solo día. Trabajamos de forma limpia y ordenada.", features: ["Instalación en 24 horas", "Limpieza incluida", "Sin obras molestas", "Resultado inmediato"] },
  { icon: Shield, title: "Impermeabilización", description: "Tratamientos profesionales para evitar humedades y filtraciones en tu baño.", features: ["Impermeabilización total", "Prevención de humedades", "Materiales de calidad", "Garantía incluida"] },
  { icon: Wrench, title: "Fontanería y Grifería", description: "Instalación y reparación de grifería, tuberías y sistemas de agua.", features: ["Grifería termostática", "Columnas de ducha", "Reparación de fugas", "Instalación completa"] },
];

const Servicios = () => {
  return (
    <Layout>
      <Helmet>
        <title>Servicios de Reformas de Baño en Cádiz | DUCHAMAS</title>
        <meta name="description" content="Servicios de cambio de bañera por ducha y reformas de baño en Cádiz. Duchas adaptadas, instalación express, impermeabilización. Presupuesto sin compromiso." />
      </Helmet>

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Servicios de reformas de baño en Cádiz" className="w-full h-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="container-custom relative z-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">Nuestros <span className="text-gradient">Servicios</span></h1>
          <p className="text-lg text-white/80 max-w-2xl font-body animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            Especialistas en duchas en toda la provincia de Cádiz. Reformas de baño, cambio de bañera por ducha y mucho más.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <ScrollReveal key={service.title} animation="fade-up" delay={index * 0.1}>
                <div className="bg-card border border-border rounded-2xl p-8 card-hover h-full shadow-elegant">
                  <div className="flex items-start gap-6">
                    <div className="w-16 h-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-8 h-8 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h2 className="font-display text-2xl font-semibold text-foreground mb-3">{service.title}</h2>
                      <p className="text-muted-foreground font-body text-sm leading-relaxed mb-4">{service.description}</p>
                      <ul className="grid grid-cols-2 gap-2 mb-6">
                        {service.features.map((feature) => (
                          <li key={feature} className="flex items-center gap-2 text-sm text-foreground/80 font-body">
                            <ArrowRight className="w-3 h-3 text-primary" />
                            {feature}
                          </li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-3">
                        <Button variant="cta" size="sm" asChild><a href="tel:956977639"><Phone className="w-4 h-4" /> Llamar</a></Button>
                        <Button variant="whatsapp" size="sm" asChild><a href="https://wa.me/34956977639" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4" /> WhatsApp</a></Button>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary-gradient">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">¿Necesitas un presupuesto?</h2>
          <p className="text-white/80 font-body mb-8 max-w-2xl mx-auto">Cuéntanos tu proyecto y te haremos un presupuesto personalizado sin compromiso.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl" asChild className="bg-white text-primary hover:bg-white/90"><a href="tel:956977639"><Phone className="w-5 h-5" /> 956 97 76 39</a></Button>
            <Button variant="whatsapp" size="xl" asChild><a href="https://wa.me/34956977639" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-5 h-5" /> WhatsApp</a></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Servicios;