import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Phone, MessageCircle, MapPin, Clock, Send, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import Layout from "@/components/layout/Layout";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import heroImage from "@/assets/hero-main.jpg";

const schedule = [
  { day: "Lunes", hours: "10:00 - 13:45" },
  { day: "Martes", hours: "10:00 - 13:45" },
  { day: "Miércoles", hours: "10:00 - 13:45" },
  { day: "Jueves", hours: "10:00 - 13:45" },
  { day: "Viernes", hours: "10:00 - 13:45" },
  { day: "Sábado", hours: "Cerrado" },
  { day: "Domingo", hours: "Cerrado" },
];

const Contacto = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: "", email: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    toast({ title: "Mensaje enviado", description: "Nos pondremos en contacto contigo lo antes posible." });
    setFormData({ name: "", email: "", phone: "", message: "" });
    setIsSubmitting(false);
  };

  return (
    <Layout>
      <Helmet>
        <title>Contacto | DUCHAMAS | Cambio de Bañera por Ducha en Cádiz | 956 97 76 39</title>
        <meta name="description" content="Contacta con DUCHAMAS en Jerez de la Frontera. Llámanos al 956 97 76 39 o escríbenos por WhatsApp. Presupuesto sin compromiso para cambio de bañera por ducha en Cádiz." />
      </Helmet>

      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img src={heroImage} alt="Contacta con DUCHAMAS" className="w-full h-full object-cover" />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="container-custom relative z-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">
            <span className="text-gradient">Contacto</span>
          </h1>
          <p className="text-lg text-white/80 max-w-2xl font-body animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            Solicita tu presupuesto sin compromiso para reformas de baño en Cádiz.
          </p>
        </div>
      </section>

      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <ScrollReveal animation="slide-left">
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">Envíanos un <span className="text-gradient">mensaje</span></h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-body text-foreground mb-2">Nombre completo *</label>
                    <Input id="name" name="name" type="text" value={formData.name} onChange={handleChange} required placeholder="Tu nombre" className="bg-card border-border rounded-xl" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-body text-foreground mb-2">Email *</label>
                      <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="tu@email.com" className="bg-card border-border rounded-xl" />
                    </div>
                    <div>
                      <label htmlFor="phone" className="block text-sm font-body text-foreground mb-2">Teléfono</label>
                      <Input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} placeholder="600 000 000" className="bg-card border-border rounded-xl" />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-body text-foreground mb-2">Mensaje *</label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required placeholder="Cuéntanos qué necesitas..." rows={5} className="bg-card border-border rounded-xl" />
                  </div>
                  <Button type="submit" variant="cta" size="lg" disabled={isSubmitting}>
                    {isSubmitting ? "Enviando..." : <><Send className="w-4 h-4" /> Solicitar Presupuesto</>}
                  </Button>
                </form>
              </div>
            </ScrollReveal>

            <ScrollReveal animation="slide-right" delay={0.2}>
              <div>
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-6">Información de <span className="text-gradient">contacto</span></h2>
                <div className="space-y-8">
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0"><Phone className="w-6 h-6 text-primary" /></div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-1">Teléfono</h3>
                      <a href="tel:956977639" className="text-primary font-body text-lg hover:underline">956 97 76 39</a>
                      <div className="mt-3 flex flex-wrap gap-3">
                        <Button variant="cta" size="sm" asChild><a href="tel:956977639"><Phone className="w-4 h-4" /> Llamar</a></Button>
                        <Button variant="whatsapp" size="sm" asChild><a href="https://wa.me/34956977639" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-4 h-4" /> WhatsApp</a></Button>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0"><Mail className="w-6 h-6 text-primary" /></div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-1">Email</h3>
                      <a href="mailto:duchamas@gmail.com" className="text-primary font-body hover:underline">duchamas@gmail.com</a>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0"><MapPin className="w-6 h-6 text-primary" /></div>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-foreground mb-1">Dirección</h3>
                      <p className="text-muted-foreground font-body">C. Évora, 1<br />11402 Jerez de la Frontera<br />Cádiz</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 group">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0"><Clock className="w-6 h-6 text-primary" /></div>
                    <div className="flex-1">
                      <h3 className="font-display text-lg font-semibold text-foreground mb-3">Horario</h3>
                      <ul className="space-y-2">
                        {schedule.map((item) => (
                          <li key={item.day} className="flex justify-between text-sm font-body">
                            <span className="text-foreground">{item.day}</span>
                            <span className={item.hours === "Cerrado" ? "text-primary" : "text-muted-foreground"}>{item.hours}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <section className="section-padding bg-primary-gradient">
        <div className="container-custom text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">¿Prefieres que te llamemos?</h2>
          <p className="text-white/80 font-body mb-8 max-w-2xl mx-auto">Déjanos tu número por WhatsApp y te contactamos en menos de 24 horas.</p>
          <Button variant="whatsapp" size="xl" asChild><a href="https://wa.me/34956977639" target="_blank" rel="noopener noreferrer"><MessageCircle className="w-5 h-5" /> Abrir WhatsApp</a></Button>
        </div>
      </section>
    </Layout>
  );
};

export default Contacto;