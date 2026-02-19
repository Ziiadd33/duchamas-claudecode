import { useState, useEffect, useRef } from "react";
import { ScrollReveal } from "@/hooks/useScrollReveal";

interface Stat {
  value: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { value: 10, suffix: "+", label: "Años de experiencia" },
  { value: 500, suffix: "+", label: "Baños reformados" },
  { value: 100, suffix: "%", label: "Satisfacción garantizada" },
  { value: 24, suffix: "h", label: "Instalación express" },
];

const useCountUp = (end: number, duration: number = 800, start: boolean = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, start]);

  return count;
};

const StatCard = ({ stat, isVisible, delay }: { stat: Stat; isVisible: boolean; delay: number }) => {
  const count = useCountUp(stat.value, 800, isVisible);

  return (
    <div 
      className="bg-card border border-border rounded-2xl p-6 md:p-8 text-center shadow-elegant transition-all duration-500 hover:shadow-xl hover:-translate-y-1"
      style={{ 
        transitionDelay: `${delay}ms`,
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
      }}
    >
      <p className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-2">
        {count}
        <span className="text-primary">{stat.suffix}</span>
      </p>
      <p className="font-body text-muted-foreground text-sm md:text-base">{stat.label}</p>
    </div>
  );
};

const StatsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  return (
    <section 
      id="estadisticas" 
      ref={sectionRef}
      className="section-padding bg-secondary/50"
    >
      <div className="container-custom">
        <ScrollReveal animation="fade-up">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Cifras que nos <span className="text-gradient">avalan</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto font-body">
              Nuestra experiencia y dedicación se reflejan en cada proyecto realizado.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <StatCard 
              key={stat.label} 
              stat={stat} 
              isVisible={isVisible}
              delay={index * 100}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
