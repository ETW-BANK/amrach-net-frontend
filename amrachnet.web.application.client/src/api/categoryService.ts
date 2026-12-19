import { apiClient } from "./apiClient";
import type { components } from "@/types/generated";

type CategoryDto = components["schemas"]["CategoryDto"];
type CreateCategoryDto = components["schemas"]["CreateCategoryDto"];
type UpdateCategoryDto = components["schemas"]["UpdateCategoryDto"];
type CategoryTreeDto = components["schemas"]["CategoryTreeDto"];

export const categoryService = {
  list: () =>
    apiClient.get<CategoryDto[]>("/api/Category").then((r) => r.data),

  getById: (id: number) =>
    apiClient.get<CategoryDto>(`/api/Category/${id}`).then((r) => r.data),

  getTree: () =>
    apiClient.get<CategoryTreeDto>("/api/Category/tree").then((r) => r.data),

  getRoot: () =>
    apiClient.get<CategoryDto[]>("/api/Category/root").then((r) => r.data),

  create: (payload: CreateCategoryDto) =>
    apiClient.post<CategoryDto>("/api/Category", payload).then((r) => r.data),

  update: (id: number, payload: UpdateCategoryDto) =>
    apiClient.put<CategoryDto>(`/api/Category/${id}`, payload).then((r) => r.data),

  remove: (id: number) =>
    apiClient.delete(`/api/Category/${id}`).then((r) => r.data),

  hasProducts: (id: number) =>
    apiClient.get<boolean>(`/api/Category/${id}/has-products`).then((r) => r.data),

  isInUse: (id: number) =>
    apiClient.get<boolean>(`/api/Category/${id}/in-use`).then((r) => r.data),

  search: (term: string) =>
    apiClient
      .get<CategoryDto[]>("/api/Category/search", { params: { term } })
      .then((r) => r.data),
};