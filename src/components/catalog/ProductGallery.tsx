import { useState, useCallback } from "react";
import { Carousel, CarouselContent, CarouselItem, CarouselPrevious, CarouselNext, type CarouselApi } from "@/components/ui/carousel";
import type { ProductImage } from "@/types/catalog";

interface ProductGalleryProps {
  images: ProductImage[];
  title: string;
}

const ProductGallery = ({ images, title }: ProductGalleryProps) => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [api, setApi] = useState<CarouselApi>();

  const onSelect = useCallback(() => {
    if (!api) return;
    setSelectedIndex(api.selectedScrollSnap());
  }, [api]);

  const scrollTo = useCallback(
    (index: number) => {
      api?.scrollTo(index);
    },
    [api],
  );

  // Subscribe to select event
  if (api) {
    api.on("select", onSelect);
  }

  if (images.length === 0) {
    return (
      <div className="rounded-2xl overflow-hidden shadow-elegant">
        <img
          src="https://placehold.co/800x600/1a5276/ffffff?text=Sin+imagen"
          alt={title}
          className="w-full h-[300px] md:h-[500px] object-cover"
        />
      </div>
    );
  }

  return (
    <div>
      <Carousel
        className="rounded-2xl overflow-hidden shadow-elegant"
        opts={{ loop: true }}
        setApi={setApi}
      >
        <CarouselContent>
          {images.map((img) => (
            <CarouselItem key={img.id}>
              <img
                src={img.url}
                alt={title}
                className="w-full h-[300px] md:h-[500px] object-cover"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        {images.length > 1 && (
          <>
            <CarouselPrevious className="left-4" />
            <CarouselNext className="right-4" />
          </>
        )}
      </Carousel>

      {images.length > 1 && (
        <div className="flex gap-3 mt-4 overflow-x-auto pb-2">
          {images.map((img, i) => (
            <button
              key={img.id}
              onClick={() => scrollTo(i)}
              className={`flex-shrink-0 w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                i === selectedIndex
                  ? "border-primary"
                  : "border-transparent opacity-60 hover:opacity-100"
              }`}
            >
              <img src={img.url} alt="" className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProductGallery;
