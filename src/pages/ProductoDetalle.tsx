import { Helmet } from "react-helmet-async";
import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { Phone, MessageCircle, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import Layout from "@/components/layout/Layout";
import { ScrollReveal } from "@/hooks/useScrollReveal";
import { useProduct } from "@/hooks/useProducts";
import ProductGallery from "@/components/catalog/ProductGallery";
import InquiryModal from "@/components/catalog/InquiryModal";
import heroImage from "@/assets/hero-main.jpg";

const ProductoDetalle = () => {
  const { slug } = useParams<{ slug: string }>();
  const { data: product, isLoading } = useProduct(slug!);
  const [inquiryOpen, setInquiryOpen] = useState(false);

  if (isLoading) {
    return (
      <Layout>
        <section className="pt-32 pb-20">
          <div className="container-custom">
            <Skeleton className="h-10 w-64 mb-4" />
            <Skeleton className="h-6 w-96" />
          </div>
        </section>
        <section className="section-padding bg-background">
          <div className="container-custom">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              <Skeleton className="h-[400px] rounded-2xl" />
              <div className="space-y-4">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-6 w-full" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-12 w-48 mt-8" />
              </div>
            </div>
          </div>
        </section>
      </Layout>
    );
  }

  if (!product) {
    return (
      <Layout>
        <section className="pt-32 pb-20 section-padding">
          <div className="container-custom text-center">
            <h1 className="font-display text-3xl font-bold text-foreground mb-4">
              Producto no encontrado
            </h1>
            <p className="text-muted-foreground font-body mb-8">
              El producto que buscas no existe o ha sido eliminado.
            </p>
            <Button variant="cta" asChild>
              <Link to="/catalogo">Volver al catálogo</Link>
            </Button>
          </div>
        </section>
      </Layout>
    );
  }

  const sortedImages = [...(product.images ?? [])].sort(
    (a, b) => a.position - b.position,
  );

  return (
    <Layout>
      <Helmet>
        <title>{product.title} | Catálogo DUCHAMAS</title>
        <meta
          name="description"
          content={product.description.slice(0, 160)}
        />
      </Helmet>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <img
            src={sortedImages[0]?.url ?? heroImage}
            alt={product.title}
            className="w-full h-full object-cover"
          />
          <div className="hero-overlay absolute inset-0" />
        </div>
        <div className="container-custom relative z-10">
          <Link
            to="/catalogo"
            className="inline-flex items-center gap-2 text-white/70 hover:text-white font-body text-sm mb-6 transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4" />
            Volver al catálogo
          </Link>
          {product.category && (
            <span className="inline-block px-3 py-1 bg-white/20 backdrop-blur-sm text-white text-xs font-body rounded-full mb-3">
              {product.category.name}
            </span>
          )}
          <h1 className="font-display text-4xl md:text-5xl font-bold text-white mb-4 animate-fade-in-up">
            {product.title}
          </h1>
        </div>
      </section>

      {/* Product Content */}
      <section className="section-padding bg-background">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Left: Image Gallery */}
            <ScrollReveal animation="slide-left">
              <ProductGallery images={sortedImages} title={product.title} />
            </ScrollReveal>

            {/* Right: Product Info */}
            <ScrollReveal animation="slide-right" delay={0.2}>
              <div>
                {product.category && (
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary text-xs font-body rounded-full mb-4">
                    {product.category.name}
                  </span>
                )}
                <h2 className="font-display text-2xl md:text-3xl font-bold text-foreground mb-4">
                  {product.title}
                </h2>
                <p className="text-muted-foreground font-body leading-relaxed mb-8 whitespace-pre-line">
                  {product.description}
                </p>

                <Button
                  variant="cta"
                  size="xl"
                  onClick={() => setInquiryOpen(true)}
                  className="transition-all duration-300 hover:scale-105"
                >
                  <Phone className="w-5 h-5" />
                  Solicitar información
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-primary-gradient">
        <div className="container-custom text-center">
          <ScrollReveal animation="fade-up">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              ¿Te interesa este producto?
            </h2>
            <p className="text-white/80 font-body mb-8 max-w-2xl mx-auto">
              Contacta con nosotros y te asesoramos sin compromiso.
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

      {/* Inquiry Modal */}
      <InquiryModal
        open={inquiryOpen}
        onOpenChange={setInquiryOpen}
        productId={product.id}
        productTitle={product.title}
      />
    </Layout>
  );
};

export default ProductoDetalle;
