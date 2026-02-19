import { useInquiries, useMarkInquiryRead } from "@/hooks/useInquiries";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Eye, EyeOff } from "lucide-react";

const InquiriesManager = () => {
  const { data: inquiries, isLoading } = useInquiries();
  const markRead = useMarkInquiryRead();

  const formatDate = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString("es-ES", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const unreadCount = inquiries?.filter((i) => !i.is_read).length ?? 0;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <h2 className="font-display text-lg font-semibold text-foreground">Consultas</h2>
          {unreadCount > 0 && (
            <Badge variant="destructive">{unreadCount} nueva(s)</Badge>
          )}
        </div>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground text-sm">Cargando...</p>
      ) : !inquiries?.length ? (
        <p className="text-muted-foreground text-sm">No hay consultas todavía.</p>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Fecha</TableHead>
                <TableHead>Nombre</TableHead>
                <TableHead>Teléfono</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Producto</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead className="w-16"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inquiries.map((inq) => (
                <TableRow key={inq.id} className={!inq.is_read ? "bg-primary/5" : ""}>
                  <TableCell className="text-sm text-muted-foreground whitespace-nowrap">
                    {formatDate(inq.created_at)}
                  </TableCell>
                  <TableCell className="font-medium">{inq.name}</TableCell>
                  <TableCell>
                    <a href={`tel:${inq.phone}`} className="text-primary hover:underline text-sm">
                      {inq.phone}
                    </a>
                  </TableCell>
                  <TableCell>
                    <a href={`mailto:${inq.email}`} className="text-primary hover:underline text-sm">
                      {inq.email}
                    </a>
                  </TableCell>
                  <TableCell className="text-sm text-muted-foreground">
                    {inq.product_title ?? "—"}
                  </TableCell>
                  <TableCell>
                    <Badge variant={inq.is_read ? "secondary" : "default"}>
                      {inq.is_read ? "Leído" : "Nuevo"}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => markRead.mutate({ id: inq.id, is_read: !inq.is_read })}
                    >
                      {inq.is_read ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};

export default InquiriesManager;
