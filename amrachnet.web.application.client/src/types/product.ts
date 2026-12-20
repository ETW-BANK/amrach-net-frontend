export interface Category {
  id: number;
  name: string;
  description?: string | null;
  icon?: string | null;
  parentCategoryId?: number | null;
  parentCategoryName?: string | null;
  attributesJson?: string | null;
  subCategories?: Category[] | null;
  productCount: number;
}

export interface ProductVariant {
  id: number;
  variantName: string;
  specificationsJson?: string | null;
  price: number;
  discountedPrice?: number | null;
  currency: string;

  // Read-only fields returned by the backend (ProductVariantDto)
  stockQuantity?: number | null;
  reservedQuantity?: number | null;

  // Write-only field sent on create (CreateProductVariantDto) — not returned by the API
  initialQuantity?: number | null;
}

export interface ProductImage {
  id: number;
  imageUrl: string;
  isPrimary: boolean;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  specifications?: string | null;
  unitOfMeasure: string;
  minimumOrderQuantity: number;
  leadTimeDays: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  categoryId: number;
  categoryName: string;
  supplierId: number;
  supplierName: string;
  supplierRating: number;
  variants: ProductVariant[];
  images: ProductImage[];
  minPrice?: number | null;
  maxPrice?: number | null;
  totalStock?: number | null;
}

export interface CreateProductVariantRequest {
  variantName: string;
  specificationsJson?: string | null;
  price: number;
  discountedPrice?: number | null;
  currency: string;
  initialQuantity?: number | null;
}

export interface CreateProductImageRequest {
  imageUrl: string;
  isPrimary: boolean;
}

export interface CreateProductRequest {
  name: string;
  description: string;
  specifications?: string | null;
  unitOfMeasure: string;
  minimumOrderQuantity: number;
  leadTimeDays: number;
  categoryId: number;
  supplierId: number;
  variants: CreateProductVariantRequest[];
  images: CreateProductImageRequest[];
}

export type UpdateProductRequest = CreateProductRequest;