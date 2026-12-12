import { apiClient } from "./apiClient";
import type {
  Category,
  CreateProductRequest,
  Product,
  UpdateProductRequest,
} from "@/types/product";

export const productService = {
  async listBySupplier(supplierId: number, includeInactive = true): Promise<Product[]> {
    const { data } = await apiClient.get<{ value: Product[]; Count: number } | Product[]>(
      `/api/Product/supplier/${supplierId}`,
      { params: { includeInactive } }
    );
    // Handle both shapes: bare array or { value: [...] }
    if (Array.isArray(data)) return data;
    return data.value ?? [];
  },

  async getById(id: number): Promise<Product> {
    const { data } = await apiClient.get<Product>(`/api/Product/${id}`);
    return data;
  },

  async create(payload: CreateProductRequest): Promise<Product> {
    const { data } = await apiClient.post<Product>("/api/Product", payload);
    return data;
  },

  async update(id: number, payload: UpdateProductRequest): Promise<Product> {
    const { data } = await apiClient.put<Product>(`/api/Product/${id}`, payload);
    return data;
  },

  async remove(id: number): Promise<void> {
    await apiClient.delete(`/api/Product/${id}`);
  },

  async toggleStatus(id: number, isActive: boolean): Promise<void> {
    // Backend expects PATCH with boolean body
    await apiClient.patch(`/api/Product/${id}/toggle-status`, isActive, {
      headers: { "Content-Type": "application/json" },
    });
  },

  async listCategories(): Promise<Category[]> {
    const { data } = await apiClient.get<{ value: Category[]; Count: number } | Category[]>(
      "/api/Category"
    );
    if (Array.isArray(data)) return data;
    return data.value ?? [];
  },
};