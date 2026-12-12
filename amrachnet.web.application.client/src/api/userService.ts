import { apiClient } from "./apiClient";
import type { UserSummary } from "@/types/api";

export const userService = {
  async list(): Promise<UserSummary[]> {
    const { data } = await apiClient.get<UserSummary[]>("/api/Users");
    return data;
  },
  async get(id: number): Promise<UserSummary> {
    const { data } = await apiClient.get<UserSummary>(`/api/Users/${id}`);
    return data;
  },
  async getByEmail(email: string): Promise<UserSummary> {
    const { data } = await apiClient.get<UserSummary>(
      `/api/Users/email/${encodeURIComponent(email)}`
    );
    return data;
  },
  async listByCompany(companyId: number): Promise<UserSummary[]> {
    const { data } = await apiClient.get<UserSummary[]>(`/api/Users/company/${companyId}`);
    return data;
  },
  async update(id: number, payload: Partial<UserSummary>): Promise<UserSummary> {
    const { data } = await apiClient.put<UserSummary>(`/api/Users/${id}`, payload);
    return data;
  },
  async remove(id: number): Promise<void> {
    await apiClient.delete(`/api/Users/${id}`);
  },
};