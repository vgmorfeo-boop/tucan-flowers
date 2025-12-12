// file: lib/types.ts

export interface HistorySection {
  id: string;
  title: string;
  content: string;
  order: number;
}

export interface Installation {
  id: string;
  name: string;
  description: string;
  image_url: string | null;
}

export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  category: string | null;
  image_url: string | null;
  active: boolean;

  // Campos adicionales para el catálogo tipo marketplace
  color?: string | null;
  stem_length?: string | null; // longitud de tallo
  pack?: string | null;        // presentación / empaque
  featured?: boolean | null;   // producto destacado
}

export interface ProductModel3D {
  id: string;
  product_id: string;
  model_url: string;
  viewer_type: string | null;
}
