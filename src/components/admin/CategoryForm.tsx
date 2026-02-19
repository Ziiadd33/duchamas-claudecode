import { useState, useEffect } from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import type { Category } from "@/types/catalog";

interface CategoryFormProps {
  category?: Category | null;
  onSubmit: (data: { name: string; slug: string; description: string }) => void;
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

const CategoryForm = ({ category, onSubmit, onCancel, isLoading }: CategoryFormProps) => {
  const [name, setName] = useState(category?.name ?? "");
  const [slug, setSlug] = useState(category?.slug ?? "");
  const [description, setDescription] = useState(category?.description ?? "");
  const [autoSlug, setAutoSlug] = useState(!category);

  useEffect(() => {
    if (autoSlug) setSlug(slugify(name));
  }, [name, autoSlug]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({ name, slug, description });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label className="text-sm font-medium">Nombre</Label>
        <Input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej: Mamparas de ducha"
          className="mt-1"
          required
        />
      </div>
      <div>
        <Label className="text-sm font-medium">Slug</Label>
        <Input
          value={slug}
          onChange={(e) => { setSlug(e.target.value); setAutoSlug(false); }}
          placeholder="mamparas-de-ducha"
          className="mt-1"
          required
        />
      </div>
      <div>
        <Label className="text-sm font-medium">Descripción</Label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Descripción de la categoría (opcional)"
          className="mt-1"
          rows={2}
        />
      </div>
      <div className="flex gap-3 justify-end">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={isLoading}>
          {isLoading ? "Guardando..." : category ? "Actualizar" : "Crear"}
        </Button>
      </div>
    </form>
  );
};

export default CategoryForm;
