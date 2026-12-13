import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { productService } from "@/api/productService";
import type { components } from "@/types/generated";

type ProductDto = components["schemas"]["ProductDto"];
type ProductSearchQuery = components["schemas"]["ProductSearchQuery"];

export const useProducts = () =>
  useQuery<ProductDto[]>({
    queryKey: ["products", "all"],
    queryFn: () => productService.getAllActive(),
    staleTime: 60_000,
  });

export const useProduct = (id: number) =>
  useQuery<ProductDto>({
    queryKey: ["product", id],
    queryFn: () => productService.getPublicById(id),
    enabled: id > 0,
    staleTime: 60_000,
  });

export const useProductsByCategory = (categoryId: number) =>
  useQuery<ProductDto[]>({
    queryKey: ["products", "category", categoryId],
    queryFn: () => productService.getByCategory(categoryId),
    enabled: categoryId > 0,
    staleTime: 60_000,
  });

export const useProductSearch = (query: ProductSearchQuery) =>
  useQuery({
    queryKey: ["products", "search", query],
    queryFn: () => productService.search(query),
    placeholderData: keepPreviousData,
    staleTime: 30_000,
  });