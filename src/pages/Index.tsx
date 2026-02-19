import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { Phone, MessageCircle, Bath, Droplets, Shield, Clock, ArrowRight, CheckCircle, MapPin, User, Mail, Send, HelpCircle } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import Layout from "@/components/layout/Layout";
import SectionGradient from "@/components/layout/SectionGradient";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import StatsSection from "@/components/StatsSection";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import heroImage from "@/assets/hero-main.jpg";
import bathroomLuxury from "@/assets/bathroom-luxury.jpg";
const services = [{
  icon: Bath,
  title: "Cambio de Bañera por Ducha",
  description: "Transformamos tu bañera en una ducha moderna, segura y accesible en tiempo récord."
}, {
  icon: Droplets,
  title: "Reformas de Baño Completas",
  description: "Renovación integral de tu baño con los mejores materiales y acabados profesionales."
}, {
  icon: Shield,
  title: "Duchas Adaptadas",
  description: "Soluciones accesibles para personas mayores o con movilidad reducida."
}, {
  icon: Clock,
  title: "Instalación Rápida",
  description: "Cambio de bañera por ducha en 24 horas. Mínimas molestias, máximo resultado."
}];
const features = ["Más de 10 años de experiencia", "Materiales de primera calidad", "Presupuesto sin compromiso", "Instalación en 24 horas", "Garantía en todos los trabajos", "Servicio en toda la provincia de Cádiz"];
const recentProjects = [{
  image: bathroomLuxury,
  title: "Cambio de Bañera por Ducha",
  location: "Jerez de la Frontera"
}, {
  image: bathroomLuxury,
  title: "Reforma de Baño Completa",
  location: "El Puerto de Santa María"
}, {
  image: bathroomLuxury,
  title: "Ducha Adaptada",
  location: "San Fernando, Cádiz"
}];
const cities = ["Jerez de la Frontera", "Cádiz", "San Fernando", "El Puerto de Santa María", "Chiclana", "Algeciras", "Sanlúcar de Barrameda", "Puerto Real", "La Línea"];
const faqs = [{
  question: "¿Cuánto tiempo tarda el cambio de bañera por ducha?",
  answer: "Nuestro servicio de cambio de bañera por ducha se realiza en tan solo 24 horas. Trabajamos de forma eficiente para minimizar las molestias y que puedas disfrutar de tu nueva ducha lo antes posible."
}, {
  question: "¿Qué incluye el precio del cambio de bañera por ducha?",
  answer: "El precio incluye todo: retirada de la bañera antigua, instalación del plato de ducha, fontanería, alicatado de la zona, mampara y todos los acabados necesarios. Sin sorpresas ni costes ocultos."
}, {
  question: "¿Ofrecen garantía en sus trabajos?",
  answer: "Sí, todos nuestros trabajos incluyen garantía. Utilizamos materiales de primera calidad y contamos con más de 10 años de experiencia que avalan nuestro compromiso con la excelencia."
}, {
  question: "¿Trabajan en toda la provincia de Cádiz?",
  answer: "Sí, damos servicio en toda la provincia de Cádiz: Jerez de la Frontera, Cádiz capital, San Fernando, El Puerto de Santa María, Chiclana, Algeciras, Sanlúcar de Barrameda, Puerto Real, La Línea y más."
}, {
  question: "¿El presupuesto es gratuito y sin compromiso?",
  answer: "Absolutamente. Te visitamos, evaluamos tu baño y te damos un presupuesto detallado totalmente gratis y sin ningún compromiso. Solo pagas si decides realizar la reforma con nosotros."
}, {
  question: "¿Puedo elegir los materiales y acabados?",
  answer: "Por supuesto. Te asesoramos sobre las mejores opciones según tus necesidades y presupuesto. Trabajamos con una amplia gama de platos de ducha, mamparas, grifería y acabados para que elijas lo que más te guste."
}];
const Index = () => {
  const {
    toast
  } = useToast();
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    email: "",
    mensaje: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const {
      name,
      value
    } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    setTimeout(() => {
      toast({
        title: "¡Solicitud enviada!",
        description: "Nos pondremos en contacto contigo lo antes posible."
      });
      setFormData({
        nombre: "",
        telefono: "",
        email: "",
        mensaje: ""
      });
      setIsSubmitting(false);
    }, 1000);
  };
  return <Layout>
      <Helmet>
        <title>DUCHAMAS | Cambio de Bañera por Ducha en Cádiz | Reformas de Baño</title>
        <meta name="description" content="DUCHAMAS - Especialistas en cambio de bañera por ducha y reformas de baño en Cádiz. Servicio en Jerez, San Fernando, El Puerto, Chiclana, Algeciras. Llámanos: 956 97 76 39" />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center">
        <div className="absolute inset-0">
          <img alt="Cambio de bañera por ducha en Cádiz - DUCHAMAS" className="w-full h-full object-cover" src={heroImage} />
          <div className="hero-overlay absolute inset-0" />
        </div>

        <div className="container-custom relative z-10 pt-32 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left side - Title and description */}
            <div>
              <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-sm text-white px-4 py-2 rounded-full text-sm font-body mb-6 animate-fade-in-up">
                <MapPin className="w-4 h-4" />
                Servicio en toda la provincia de Cádiz
              </div>
              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6 animate-fade-in-up">
                Especialistas en <span className="text-gradient">Cambio de Bañera por Ducha</span>
              </h1>
              <p className="text-base md:text-lg text-white/90 mb-8 font-body leading-relaxed animate-fade-in-up delay-200 opacity-0" style={{
              animationDelay: "0.2s",
              animationFillMode: "forwards"
            }}>
                En <strong className="text-white">DUCHAMAS</strong> somos expertos en reformas de baño y cambio de
                bañera por ducha en toda la provincia de Cádiz. Transformamos tu baño en un espacio moderno, seguro y
                accesible.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up opacity-0" style={{
              animationDelay: "0.4s",
              animationFillMode: "forwards"
            }}>
                <Button variant="hero" size="lg" asChild className="transition-all duration-300 hover:scale-105">
                  <a href="tel:956977639" className="flex items-center gap-3">
                    <Phone className="w-5 h-5" />
                    956 97 76 39
                  </a>
                </Button>
                <Button variant="heroOutline" size="lg" asChild className="transition-all duration-300 hover:scale-105">
                  <a href="https://wa.me/34956977639" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                    <MessageCircle className="w-5 h-5" />
                    WhatsApp
                  </a>
                </Button>
              </div>
            </div>

            {/* Right side - Contact Form */}
            <div className="flex justify-center lg:justify-end animate-fade-in-up opacity-0" style={{
            animationDelay: "0.3s",
            animationFillMode: "forwards"
          }}>
              <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl p-6 md:p-8 shadow-elegant">
                <h2 className="font-display text-xl md:text-2xl font-bold text-foreground mb-2 text-center">
                  Solicita tu GRATIS Presupuesto
                </h2>
                <p className="text-muted-foreground text-sm mb-6 text-center font-body">
                  Te contactamos en menos de 24 horas
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <Label htmlFor="nombre" className="text-foreground font-body text-sm">
                      Nombre
                    </Label>
                    <div className="relative mt-1">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input id="nombre" name="nombre" type="text" placeholder="Tu nombre" value={formData.nombre} onChange={handleInputChange} className="pl-10 rounded-xl border-border focus:border-primary" required />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="telefono" className="text-foreground font-body text-sm">
                      Teléfono
                    </Label>
                    <div className="relative mt-1">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input id="telefono" name="telefono" type="tel" placeholder="Tu teléfono" value={formData.telefono} onChange={handleInputChange} className="pl-10 rounded-xl border-border focus:border-primary" required />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="email" className="text-foreground font-body text-sm">
                      Correo electrónico
                    </Label>
                    <div className="relative mt-1">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input id="email" name="email" type="email" placeholder="Tu email" value={formData.email} onChange={handleInputChange} className="pl-10 rounded-xl border-border focus:border-primary" required />
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="mensaje" className="text-foreground font-body text-sm">
                      ¿Cómo podemos ayudarte?
                    </Label>
                    <Textarea id="mensaje" name="mensaje" placeholder="Cuéntanos qué necesitas..." value={formData.mensaje} onChange={handleInputChange} className="mt-1 rounded-xl border-border focus:border-primary resize-none" rows={3} />
                  </div>

                  <Button type="submit" variant="cta" size="lg" className="w-full transition-all duration-300 hover:scale-[1.02]" disabled={isSubmitting}>
                    {isSubmitting ? "Enviando..." : <>
                        <Send className="w-4 h-4 mr-2" />
                        SOLICITAR PRESUPUESTO GRATIS
                      </>}
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>

        {/* Gradient fade at bottom of hero */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-b from-transparent via-background/50 to-background pointer-events-none" />
      </section>

      {/* Services Section */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Reformas de Baño en <span className="text-gradient">Cádiz</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto font-body">
                Somos especialistas en duchas en toda la provincia de Cádiz. Nos ocupamos de todo: desde el diseño hasta
                la instalación final.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => <ScrollReveal key={service.title} animation="fade-up" delay={index * 0.1}>
                <div className="bg-card border border-border rounded-2xl p-8 card-hover h-full shadow-elegant">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 transition-all duration-300 hover:scale-110 hover:bg-primary/20">
                    <service.icon className="w-7 h-7 text-primary transition-transform duration-300" />
                  </div>
                  <h3 className="font-display text-xl font-semibold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground font-body text-sm leading-relaxed">{service.description}</p>
                </div>
              </ScrollReveal>)}
          </div>

          <ScrollReveal animation="fade-up" delay={0.4}>
            <div className="text-center mt-12 px-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="cta" size="lg" className="transition-all duration-300 hover:scale-105 text-sm sm:text-base whitespace-normal sm:whitespace-nowrap">
                    <span className="hidden sm:inline">Solicitar presupuesto gratuito</span>
                    <span className="sm:hidden">Pedir presupuesto Gratuito</span>
                    <ArrowRight className="w-4 h-4 ml-2 flex-shrink-0" />
                  </Button>
                </DialogTrigger>
                <DialogContent className="w-[calc(100vw-2rem)] max-w-[450px] sm:max-w-md bg-white/95 backdrop-blur-md rounded-2xl p-0 border-0 max-h-[90vh] overflow-y-auto">
                  <DialogHeader className="p-6 pb-0">
                    <DialogTitle className="font-display text-xl md:text-2xl font-bold text-foreground text-center">
                      Solicita tu Presupuesto Gratis
                    </DialogTitle>
                    <DialogDescription className="text-muted-foreground text-sm text-center font-body mt-2">
                      Te contactamos en menos de 24 horas
                    </DialogDescription>
                  </DialogHeader>
                  <form onSubmit={handleSubmit} className="p-6 pt-4 space-y-4">
                    <div>
                      <Label htmlFor="popup-nombre" className="text-foreground font-body text-sm">
                        Nombre
                      </Label>
                      <div className="relative mt-1">
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input id="popup-nombre" name="nombre" type="text" placeholder="Tu nombre" value={formData.nombre} onChange={handleInputChange} className="pl-10 rounded-xl border-border focus:border-primary" required />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="popup-telefono" className="text-foreground font-body text-sm">
                        Teléfono
                      </Label>
                      <div className="relative mt-1">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input id="popup-telefono" name="telefono" type="tel" placeholder="Tu teléfono" value={formData.telefono} onChange={handleInputChange} className="pl-10 rounded-xl border-border focus:border-primary" required />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="popup-email" className="text-foreground font-body text-sm">
                        Correo electrónico
                      </Label>
                      <div className="relative mt-1">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input id="popup-email" name="email" type="email" placeholder="Tu email" value={formData.email} onChange={handleInputChange} className="pl-10 rounded-xl border-border focus:border-primary" required />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="popup-mensaje" className="text-foreground font-body text-sm">
                        ¿Cómo podemos ayudarte?
                      </Label>
                      <Textarea id="popup-mensaje" name="mensaje" placeholder="Cuéntanos qué necesitas..." value={formData.mensaje} onChange={handleInputChange} className="mt-1 rounded-xl border-border focus:border-primary resize-none" rows={3} />
                    </div>

                    <Button type="submit" variant="cta" size="lg" className="w-full transition-all duration-300 hover:scale-[1.02]" disabled={isSubmitting}>
                      {isSubmitting ? "Enviando..." : <>
                          <Send className="w-4 h-4 mr-2" />
                          Solicitar Presupuesto
                        </>}
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Features Section */}
      <section className="section-padding section-dark">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal animation="slide-left">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-6">
                  ¿Por qué elegir <span className="text-gradient">DUCHAMAS</span>?
                </h2>
                <p className="text-white/70 font-body mb-8 leading-relaxed">
                  Somos la empresa de reformas de baño de referencia en Cádiz, Jerez, San Fernando, El Puerto, Chiclana,
                  Algeciras y toda la provincia. Nuestro compromiso con la calidad y la satisfacción del cliente nos
                  avala.
                </p>

                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {features.map((feature, index) => <ScrollReveal key={feature} animation="slide-right" delay={0.1 + index * 0.05}>
                      <li className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 transition-transform duration-300 hover:scale-110" />
                        <span className="text-white font-body">{feature}</span>
                      </li>
                    </ScrollReveal>)}
                </ul>

                <div className="mt-10">
                  <Button variant="cta" size="lg" asChild className="transition-all duration-300 hover:scale-105">
                    <Link to="/sobre-nosotros">Conoce más sobre nosotros</Link>
                  </Button>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-right" delay={0.2}>
              <div className="relative group px-4 sm:px-0">
                <img src={bathroomLuxury} alt="Reforma de baño en Cádiz - DUCHAMAS" className="rounded-2xl shadow-elegant transition-transform duration-500 group-hover:scale-[1.02] w-full" />
                <div className="absolute -bottom-4 left-2 sm:-bottom-6 sm:-left-6 bg-primary text-white p-4 sm:p-6 rounded-2xl shadow-lg transition-all duration-500 group-hover:-translate-y-2 group-hover:shadow-xl">
                  <p className="font-display text-2xl sm:text-4xl font-bold">10+</p>
                  <p className="font-body text-xs sm:text-sm">Años de experiencia</p>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <StatsSection />

      {/* Recent Projects */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-16">
              <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
                Nuestros Trabajos en <span className="text-gradient">Cádiz</span>
              </h2>
              <p className="text-muted-foreground max-w-2xl mx-auto font-body">
                Descubre algunos de nuestros cambios de bañera por ducha y reformas de baño en la provincia de Cádiz.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {recentProjects.map((project, index) => <ScrollReveal key={project.title} animation="fade-up" delay={index * 0.15}>
                <div className="group relative overflow-hidden rounded-2xl card-hover shadow-elegant">
                  <img src={project.image} alt={project.title} className="w-full h-72 object-cover transition-transform duration-500 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                    <h3 className="font-display text-xl font-semibold text-white">{project.title}</h3>
                    <p className="text-white/80 font-body text-sm">{project.location}</p>
                  </div>
                </div>
              </ScrollReveal>)}
          </div>

          <ScrollReveal animation="fade-up" delay={0.4}>
            <div className="text-center mt-12">
              <Button variant="outline" size="lg" asChild className="transition-all duration-300 hover:scale-105">
                <Link to="/nuestras-reformas" className="flex items-center gap-2">
                  Ver galería completa
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding section-dark">
        <div className="container-custom">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-12">
              
              <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Preguntas <span className="text-gradient">Frecuentes</span>
              </h2>
              <p className="text-white/70 max-w-2xl mx-auto font-body">
                Resolvemos las dudas más comunes sobre nuestros servicios de cambio de bañera por ducha y reformas de baño.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal animation="fade-up" delay={0.2}>
            <div className="max-w-3xl mx-auto">
              <Accordion type="single" collapsible className="space-y-4">
                {faqs.map((faq, index) => <AccordionItem key={index} value={`item-${index}`} className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl px-6 data-[state=open]:bg-white/10 transition-colors">
                    <AccordionTrigger className="text-white font-display text-left hover:no-underline py-5">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-white/70 font-body pb-5">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>)}
              </Accordion>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Cities Section */}
      <section className="py-12 bg-secondary">
        <div className="container-custom">
          <ScrollReveal animation="fade-up">
            <div className="text-center mb-8">
              <h3 className="font-display text-xl font-semibold text-foreground mb-2">
                Empresa de reformas de baño en toda la provincia de Cádiz
              </h3>
              <p className="text-muted-foreground font-body text-sm">
                Cambio de bañera por ducha en Cádiz, Jerez, San Fernando, El Puerto, Chiclana, Algeciras y más
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {cities.map(city => <span key={city} className="bg-card px-4 py-2 rounded-full text-sm font-body text-foreground border border-border">
                  {city}
                </span>)}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-gradient">
        <div className="container-custom text-center">
          <ScrollReveal animation="fade-up">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              ¿Listo para renovar tu baño?
            </h2>
            <p className="text-white/80 font-body mb-8 max-w-2xl mx-auto">
              Contacta con nosotros hoy mismo y solicita tu presupuesto sin compromiso. Cambio de bañera por ducha en 24
              horas.
            </p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="secondary" size="xl" asChild className="bg-white text-primary hover:bg-white/90 transition-all duration-300 hover:scale-105">
                <a href="tel:956977639" className="flex items-center gap-3">
                  <Phone className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
                  956 97 76 39
                </a>
              </Button>
              <Button variant="whatsapp" size="xl" asChild className="transition-all duration-300 hover:scale-105">
                <a href="https://wa.me/34956977639" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3">
                  <MessageCircle className="w-5 h-5 transition-transform duration-300 group-hover:rotate-12" />
                  Escríbenos por WhatsApp
                </a>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>;
};
export default Index;