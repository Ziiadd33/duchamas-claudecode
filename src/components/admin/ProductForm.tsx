import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCategories } from "@/hooks/useCategories";
import ImageUploader from "./ImageUploader";
import type { Product } from "@/types/catalog";

interface ProductFormProps {
  product?: Product | null;
  onSubmit: (data: {
    title: string;
    slug: string;
    description: string;
    category_id: string | null;
    is_active: boolean;
  }) => void;
  onCancel: () => void;
  isLoading?: boolean;
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const ProductForm = ({ product, onSubmit, onCancel, isLoading }: ProductFormProps) => {
  const { data: categories } = useCategories();
  const [title, setTitle] = useState(product?.title ?? "");
  const [slug, setSlug] = useState(product?.slug ?? "");
  const [description, setDescription] = useState(product?.description ?? "");
  const [categoryId, setCategoryId] = useState<string>(product?.category_id ?? "none");
  const [isActive, setIsActive] = useState(product?.is_active ?? true);
  const [autoSlug, setAutoSlug] = useState(!product);

  useEffect(() => {
    if (autoSlug) setSlug(slugify(title));
  }, [title, autoSlug]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      title,
      slug,
      description,
      category_id: categoryId === "none" ? null : categoryId,
      is_active: isActive,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <Label className="text-sm font-medium">Título del producto</Label>
        <Input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: Mampara de cristal templado"
          className="mt-1"
          required
        />
      </div>

      <div>
        <Label className="text-sm font-medium">Slug (URL)</Label>
        <Input
          value={slug}
          onChange={(e) => { setSlug(e.target.value); setAutoSlug(false); }}
          placeholder="mampara-cristal-templado"
          className="mt-1"
          required
        />
      </div>

      <div>
        <Label className="text-sm font-medium">Descripción</Label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descripción del producto..."
          className="mt-1"
          rows={4}
          required
        />
      </div>

      <div>
        <Label className="text-sm font-medium">Categoría</Label>
        <Select value={categoryId} onValueChange={setCategoryId}>
          <SelectTrigger className="mt-1">
            <SelectValue placeholder="Sin categoría" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="none">Sin categoría</SelectItem>
            {categories?.map((cat) => (
              <SelectItem key={cat.id} value={cat.id}>
                {cat.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="flex items-center gap-3">
        <Switch checked={isActive} onCheckedChange={setIsActive} />
        <Label className="text-sm">Producto activo (visible en catálogo)</Label>
      </div>

      {/* Image uploader only when editing an existing product */}
      {product && (
        <div>
          <Label className="text-sm font-medium mb-2 block">Imágenes</Label>
          <ImageUploader productId={product.id} images={product.images ?? []} />
        </div>
      )}

      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Guardando..." : product ? "Actualizar" : "Crear producto"}
        </Button>
      </div>
    </form>
  );
};

export default ProductForm;
