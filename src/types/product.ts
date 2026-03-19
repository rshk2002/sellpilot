export type Platform = "coupang" | "naver" | "amazon";

export type ProductStatus =
  | "pending"
  | "analyzing"
  | "generating"
  | "completed"
  | "failed";

export interface Product {
  id: string;
  user_id: string;
  original_name: string;
  category: string | null;
  price: number | null;
  features: string[];
  target_audience: string | null;
  status: ProductStatus;
  created_at: string;
}

export interface ProductImage {
  id: string;
  product_id: string;
  storage_path: string;
  public_url: string;
  ai_analysis: ImageAnalysis | null;
  created_at: string;
}

export interface ImageAnalysis {
  product_type: string;
  category_suggestion: string;
  physical_attributes: {
    colors: string[];
    materials: string[];
    size_description: string;
  };
  key_features: string[];
  use_cases: string[];
  target_demographic: string;
  brand_visible: string | null;
  selling_points: string[];
}

export interface SEOResult {
  id: string;
  product_id: string;
  platform: Platform;
  title: string;
  description: string;
  keywords: string[];
  meta_title: string | null;
  meta_description: string | null;
  tags: string[];
  created_at: string;
}

export interface GenerateRequest {
  product_id: string;
  platforms: Platform[];
}

export interface GenerateResponse {
  product_id: string;
  results: SEOResult[];
}
