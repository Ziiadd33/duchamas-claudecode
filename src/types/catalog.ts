export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  created_at: string;
}

export interface Product {
  id: string;
  title: string;
  slug: string;
  description: string;
  category_id: string | null;
  is_active: boolean;
  created_at: string;
  updated_at: string;
  category?: Category;
  images?: ProductImage[];
}

export interface ProductImage {
  id: string;
  product_id: string;
  url: string;
  storage_path: string;
  position: number;
  created_at: string;
}

export interface Inquiry {
  id: string;
  product_id: string | null;
  product_title: string | null;
  name: string;
  phone: string;
  email: string;
  created_at: string;
  is_read: boolean;
}
