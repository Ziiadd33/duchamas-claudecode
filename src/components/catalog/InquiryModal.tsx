import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { User, Phone, Mail, Send } from "lucide-react";
import { useCreateInquiry } from "@/hooks/useInquiries";
import { useToast } from "@/hooks/use-toast";

interface InquiryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productId: string;
  productTitle: string;
}

const InquiryModal = ({ open, onOpenChange, productId, productTitle }: InquiryModalProps) => {
  const { toast } = useToast();
  const submitInquiry = useCreateInquiry();
  const [formData, setFormData] = useState({ name: "", phone: "", email: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await submitInquiry.mutateAsync({
        product_id: productId,
        product_title: productTitle,
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
      });
      toast({
        title: "¡Solicitud enviada!",
        description: "Nos pondremos en contacto contigo lo antes posible.",
      });
      onOpenChange(false);
      setFormData({ name: "", phone: "", email: "" });
    } catch {
      toast({
        title: "Error al enviar",
        description: "Inténtalo de nuevo o llámanos directamente.",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100vw-2rem)] max-w-[450px] sm:max-w-md bg-white/95 backdrop-blur-md rounded-2xl p-0 border-0 max-h-[90vh] overflow-y-auto">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="font-display text-xl md:text-2xl font-bold text-foreground text-center">
            Solicitar información
          </DialogTitle>
          <DialogDescription className="text-muted-foreground text-sm text-center font-body mt-2">
            {productTitle}
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="p-6 pt-4 space-y-4">
          <div>
            <Label htmlFor="inq-name" className="text-foreground font-body text-sm">
              Nombre
            </Label>
            <div className="relative mt-1">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="inq-name"
                type="text"
                placeholder="Tu nombre"
                className="pl-10 rounded-xl border-border focus:border-primary"
                required
                value={formData.name}
                onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="inq-phone" className="text-foreground font-body text-sm">
              Teléfono
            </Label>
            <div className="relative mt-1">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="inq-phone"
                type="tel"
                placeholder="Tu teléfono"
                className="pl-10 rounded-xl border-border focus:border-primary"
                required
                value={formData.phone}
                onChange={(e) => setFormData((p) => ({ ...p, phone: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="inq-email" className="text-foreground font-body text-sm">
              Correo electrónico
            </Label>
            <div className="relative mt-1">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                id="inq-email"
                type="email"
                placeholder="Tu email"
                className="pl-10 rounded-xl border-border focus:border-primary"
                required
                value={formData.email}
                onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="cta"
            size="lg"
            className="w-full transition-all duration-300 hover:scale-[1.02]"
            disabled={submitInquiry.isPending}
          >
            {submitInquiry.isPending ? (
              "Enviando..."
            ) : (
              <>
                <Send className="w-4 h-4 mr-2" />
                Solicitar información
              </>
            )}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default InquiryModal;
