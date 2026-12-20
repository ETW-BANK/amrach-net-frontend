import { apiClient } from "./apiClient";

export interface SupplierRating {
  id: number;
  supplierId: number;
  ratedByUserId: number;
  ratedByUserName: string;
  score: number;
  comment?: string | null;
  createdAt: string;
  updatedAt?: string | null;
}

export const supplierRatingService = {
  async list(supplierId: number): Promise<SupplierRating[]> {
    const { data } = await apiClient.get<SupplierRating[]>(
      `/api/suppliers/${supplierId}/ratings`
    );
    return data;
  },
  async rate(supplierId: number, score: number, comment?: string): Promise<SupplierRating> {
    const { data } = await apiClient.post<SupplierRating>(
      `/api/suppliers/${supplierId}/ratings`,
      { score, comment: comment ?? null }
    );
    return data;
  },
};