import { apiClient } from "./apiClient";
import type {
  Category,
  CreateProductRequest,
  Product,
  UpdateProductRequest,
} from "@/types/product";

export const productService = {
  async listBySupplier(supplierId: number, includeInactive = true): Promise<Product[]> {
    const { data } = await apiClient.get<Product[]>(
      `/api/Product/supplier/${supplierId}`,
      { params: { includeInactive } }
    );
    return Array.isArray(data) ? data : [];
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

  async toggleStatus(id: number): Promise<Product> {
    const { data } = await apiClient.post<Product>(`/api/Product/${id}/toggle-status`);
    return data;
  },

  async listCategories(): Promise<Category[]> {
    const { data } = await apiClient.get<Category[]>("/api/Category");
    return Array.isArray(data) ? data : [];
  },
};