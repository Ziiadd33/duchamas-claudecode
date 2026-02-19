import { Helmet } from "react-helmet-async";
import { useState } from "react";
import { Phone, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Layout from "@/components/layout/Layout";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useProducts } from "@/hooks/useProducts";
import { useCategories } from "@/hooks/useCategories";
import CategoryFilter from "@/components/catalog/CategoryFilter";
import ProductCard from "@/components/catalog/ProductCard";
import heroImage from "@/assets/hero-main.jpg";

const Catalogo = () => {
  const [activeCategory, setActiveCategory] = useState("todos");
  const { data: categories } = useCategories();
  const { data: products, isLoading } = useProducts(activeCategory);

  return (
    <Layout>
      <Helmet>
        <title>Catálogo de Productos | DUCHAMAS</title>
        <meta
          name="description"
          content="Descubre nuestro catálogo de productos para reformas de baño: mamparas, platos de ducha, grifería y más. DUCHAMAS, especialistas en Cádiz."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-32 pb-36 md:pt-40 md:pb-36">
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Catálogo de productos DUCHAMAS"
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="container-custom relative z-10">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">
            Nuestro <span className="text-gradient">Catálogo</span>
          </h1>
          <p
            className="text-lg text-white/80 max-w-2xl font-body animate-fade-in-up opacity-0"
            style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
          >
            Descubre nuestra selección de productos para la reforma de tu baño.
          </p>
        </div>

        {/* Floating filter buttons */}
        <div className="absolute bottom-4 md:bottom-6 left-0 right-0 z-10 px-2">
          <div className="container-custom">
            <CategoryFilter
              categories={categories}
              active={activeCategory}
              onChange={setActiveCategory}
            />
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          {isLoading ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
              {[...Array(6)].map((_, i) => (
                <Skeleton key={i} className="h-40 md:h-72 rounded-xl md:rounded-2xl" />
              ))}
            </div>
          ) : !products?.length ? (
            <div className="text-center py-20">
              <p className="text-muted-foreground font-body text-lg">
                No hay productos disponibles en esta categoría.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 md:gap-8">
              {products.map((product, index) => (
                <ScrollReveal key={product.id} animation="fade-up" delay={index * 0.1}>
                  <ProductCard product={product} />
                </ScrollReveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-gradient">
        <div className="container-custom text-center">
          <ScrollReveal animation="fade-up">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              ¿Necesitas asesoramiento?
            </h2>
            <p className="text-white/80 font-body mb-8 max-w-2xl mx-auto">
              Contacta con nosotros y te ayudamos a elegir los mejores productos para tu reforma.
            </p>
          </ScrollReveal>
          <ScrollReveal animation="fade-up" delay={0.2}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="secondary"
                size="xl"
                asChild
                className="bg-white text-primary hover:bg-white/90 transition-all duration-300 hover:scale-105"
              >
                <a href="tel:956977639" className="flex items-center gap-3">
                  <Phone className="w-5 h-5" />
                  956 97 76 39
                </a>
              </Button>
              <Button
                variant="whatsapp"
                size="xl"
                asChild
                className="transition-all duration-300 hover:scale-105"
              >
                <a
                  href="https://wa.me/34956977639"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3"
                >
                  <MessageCircle className="w-5 h-5" />
                  Escríbenos por WhatsApp
                </a>
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </Layout>
  );
};

export default Catalogo;
