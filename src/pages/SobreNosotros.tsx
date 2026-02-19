import { Helmet } from "react-helmet-async";
import { Phone, MessageCircle, CheckCircle, Award, Users, Clock, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import heroImage from "@/assets/hero-main.jpg";
import bathroomImage from "@/assets/bathroom-modern-2.jpg";

const values = [
  { icon: Award, title: "Calidad", description: "Materiales de primera calidad y acabados profesionales garantizados." },
  { icon: Users, title: "Profesionalidad", description: "Equipo cualificado con años de experiencia en reformas de baño." },
  { icon: Clock, title: "Rapidez", description: "Cambio de bañera por ducha en 24 horas. Mínimas molestias." },
  { icon: Shield, title: "Garantía", description: "Todos nuestros trabajos cuentan con garantía por escrito." },
];

const milestones = [
  { number: "10+", label: "Años de experiencia" },
  { number: "500+", label: "Baños reformados" },
  { number: "100%", label: "Clientes satisfechos" },
  { number: "24h", label: "Instalación express" },
];

const SobreNosotros = () => {
  return (
    <Layout>
      <Helmet>
        <title>Sobre Nosotros | DUCHAMAS | Empresa de Reformas de Baño en Cádiz</title>
        <meta name="description" content="Conoce a DUCHAMAS, tu empresa de reformas de baño de confianza en Cádiz. Más de 10 años de experiencia en cambio de bañera por ducha en toda la provincia." />
      </Helmet>

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Equipo de DUCHAMAS" className="w-full h-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="container-custom relative z-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">Sobre <span className="text-gradient">Nosotros</span></h1>
          <p className="text-lg text-white/80 max-w-2xl font-body animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            Más de 10 años transformando baños en toda la provincia de Cádiz.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal animation="slide-left">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">Nuestra <span className="text-gradient">Historia</span></h2>
                <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
                  <p><strong className="text-foreground">DUCHAMAS</strong> nació en Jerez de la Frontera con un objetivo claro: ofrecer servicios de reformas de baño de alta calidad con un trato cercano y personalizado.</p>
                  <p>Desde nuestros inicios, nos hemos especializado en el cambio de bañera por ducha, convirtiéndonos en referentes en toda la provincia de Cádiz. Trabajamos en Jerez, San Fernando, El Puerto de Santa María, Chiclana, Algeciras y más.</p>
                  <p>Nuestro equipo está formado por profesionales especializados en reformas de baño, fontanería, alicatado y acabados. Esta especialización nos permite ofrecer un servicio integral y de calidad.</p>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal animation="slide-right" delay={0.2}>
              <div className="relative group">
                <img src={bathroomImage} alt="Reforma de baño en Cádiz" className="rounded-2xl shadow-elegant transition-transform duration-500 group-hover:scale-[1.02]" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-padding section-dark">
        <div className="container-custom">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">Nuestros <span className="text-gradient">Valores</span></h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <ScrollReveal key={value.title} animation="fade-up" delay={index * 0.1}>
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 text-center card-hover h-full">
                  <div className="w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mx-auto mb-6">
                    <value.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-white mb-3">{value.title}</h3>
                  <p className="text-white/70 font-body text-sm leading-relaxed">{value.description}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {milestones.map((milestone, index) => (
              <ScrollReveal key={milestone.label} animation="scale" delay={index * 0.1}>
                <div className="text-center group">
                  <p className="font-display text-4xl md:text-5xl font-bold text-primary mb-2 transition-transform duration-300 group-hover:scale-110">{milestone.number}</p>
                  <p className="text-muted-foreground font-body">{milestone.label}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-secondary">
        <div className="container-custom">
          <ScrollReveal animation="fade-up">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">Nuestra <span className="text-gradient">Filosofía</span></h2>
              <p className="text-muted-foreground font-body leading-relaxed mb-8">
                En DUCHAMAS creemos que cada baño es único y merece una atención personalizada. Somos un equipo local que conoce Cádiz y sus particularidades. Tratamos cada proyecto como si fuera nuestra propia casa.
              </p>
              <ul className="space-y-3 text-left max-w-lg mx-auto">
                {["Escuchamos tus necesidades", "Asesoramos sin compromisos", "Presupuestamos de forma transparente", "Ejecutamos con profesionalidad", "Garantizamos nuestro trabajo"].map((item, index) => (
                  <ScrollReveal key={item} animation="slide-right" delay={0.1 + index * 0.08}>
                    <li className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                      <span className="text-foreground font-body">{item}</span>
                    </li>
                  </ScrollReveal>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding bg-primary-gradient">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">¿Hablamos de tu proyecto?</h2>
          <p className="text-white/80 font-body mb-8 max-w-2xl mx-auto">Cuéntanos tu idea y te ayudamos a hacerla realidad. Primera consulta sin compromiso.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="secondary" size="xl" asChild className="bg-white text-primary hover:bg-white/90"><a href="tel:956977639"><Phone className="w-5 h-5" /> 956 97 76 39</a></Button>
            <Button variant="whatsapp" size="xl" asChild><a href="https://wa.me/34956977639" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-5 h-5" /> WhatsApp</a></Button>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default SobreNosotros;