import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import AdminLayout from "@/components/admin/AdminLayout";
import ProductsManager from "@/components/admin/ProductsManager";
import CategoriesManager from "@/components/admin/CategoriesManager";
import InquiriesManager from "@/components/admin/InquiriesManager";
import { useInquiries } from "@/hooks/useInquiries";

const Admin = () => {
  const { data: inquiries } = useInquiries();
  const unreadCount = inquiries?.filter((i) => !i.is_read).length ?? 0;

  return (
    <AdminLayout>
      <Tabs defaultValue="products">
        <TabsList className="mb-8">
          <TabsTrigger value="products">Productos</TabsTrigger>
          <TabsTrigger value="categories">Categorías</TabsTrigger>
          <TabsTrigger value="inquiries" className="flex items-center gap-2">
            Consultas
            {unreadCount > 0 && (
              <Badge variant="destructive" className="text-[10px] px-1.5 py-0 min-w-[18px] h-[18px]">
                {unreadCount}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products">
          <ProductsManager />
        </TabsContent>

        <TabsContent value="categories">
          <CategoriesManager />
        </TabsContent>

        <TabsContent value="inquiries">
          <InquiriesManager />
        </TabsContent>
      </Tabs>
    </AdminLayout>
  );
};

export default Admin;
