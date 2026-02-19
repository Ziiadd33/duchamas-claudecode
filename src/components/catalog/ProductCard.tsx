import { Link } from "react-router-dom";
import type { Product } from "@/types/catalog";

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const mainImage = [...(product.images ?? [])]
    .sort((a, b) => a.position - b.position)[0];

  return (
    <Link to={`/catalogo/${product.slug}`}>
      <div className="group relative isolate overflow-hidden rounded-xl md:rounded-2xl cursor-pointer card-hover shadow-elegant">
        <img
          src={mainImage?.url ?? "https://placehold.co/600x400/1a5276/ffffff?text=Sin+imagen"}
          alt={product.title}
          className="w-full h-40 md:h-72 object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-80" />
        <div className="absolute bottom-0 left-0 right-0 p-3 md:p-6">
          {product.category && (
            <span className="inline-block px-2 py-0.5 md:px-3 md:py-1 bg-white/20 backdrop-blur-sm text-white text-[10px] md:text-xs font-body rounded-full mb-1 md:mb-2">
              {product.category.name}
            </span>
          )}
          <h3 className="font-display text-sm md:text-xl font-semibold text-white line-clamp-2">
            {product.title}
          </h3>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
