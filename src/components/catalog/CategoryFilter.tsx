import type { Category } from "@/types/catalog";

interface CategoryFilterProps {
  categories: Category[] | undefined;
  active: string;
  onChange: (slug: string) => void;
}

const CategoryFilter = ({ categories, active, onChange }: CategoryFilterProps) => {
  const allCategories = [{ slug: "todos", name: "Todos" }, ...(categories ?? [])];

  return (
    <div className="flex flex-wrap gap-2 md:gap-3 justify-center">
      {allCategories.map((cat) => (
        <button
          key={cat.slug}
          onClick={() => onChange(cat.slug)}
          className={`px-3 py-1.5 md:px-6 md:py-2 rounded-full font-body text-xs md:text-sm transition-all duration-300 hover:scale-105 backdrop-blur-md shadow-lg ${
            active === cat.slug
              ? "bg-primary text-white"
              : "bg-white/20 text-white border border-white/30 hover:bg-white/30"
          }`}
        >
          {cat.name}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
