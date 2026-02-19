import { useState, useRef } from "react";
import { useUploadProductImage, useDeleteProductImage } from "@/hooks/useProductImages";
import { Button } from "@/components/ui/button";
import { Upload, X, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import type { ProductImage } from "@/types/catalog";

interface ImageUploaderProps {
  productId: string;
  images: ProductImage[];
}

const ImageUploader = ({ productId, images }: ImageUploaderProps) => {
  const uploadImage = useUploadProductImage();
  const deleteImage = useDeleteProductImage();
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);

  const sorted = [...images].sort((a, b) => a.position - b.position);

  const handleFiles = async (files: FileList) => {
    setUploading(true);
    const startPos = images.length;
    try {
      for (let i = 0; i < files.length; i++) {
        await uploadImage.mutateAsync({
          productId,
          file: files[i],
          position: startPos + i,
        });
      }
      toast({ title: `${files.length} imagen(es) subida(s)` });
    } catch {
      toast({ title: "Error al subir imagen", variant: "destructive" });
    }
    setUploading(false);
  };

  const handleDelete = async (img: ProductImage) => {
    try {
      await deleteImage.mutateAsync({ id: img.id, storagePath: img.storage_path });
      toast({ title: "Imagen eliminada" });
    } catch {
      toast({ title: "Error al eliminar imagen", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() => fileInputRef.current?.click()}
          disabled={uploading}
        >
          {uploading ? (
            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
          ) : (
            <Upload className="w-4 h-4 mr-2" />
          )}
          {uploading ? "Subiendo..." : "Añadir imágenes"}
        </Button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          className="hidden"
          onChange={(e) => e.target.files && handleFiles(e.target.files)}
        />
      </div>

      {sorted.length > 0 && (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
          {sorted.map((img) => (
            <div key={img.id} className="relative group rounded-xl overflow-hidden border border-border">
              <img
                src={img.url}
                alt=""
                className="w-full h-24 object-cover"
              />
              <button
                type="button"
                onClick={() => handleDelete(img)}
                className="absolute top-1 right-1 w-6 h-6 rounded-full bg-destructive text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <X className="w-3 h-3" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
