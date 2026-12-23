import { apiClient } from "./apiClient";
import type { CompanyDto, CreateCompanyDto } from "@/types/api";

export const companyService = {
  async list(): Promise<CompanyDto[]> {
    const { data } = await apiClient.get<CompanyDto[]>("/api/Companies");
    return data;
  },

  async get(id: number): Promise<CompanyDto> {
    const { data } = await apiClient.get<CompanyDto>(`/api/Companies/${id}`);
    return data;
  },

  async create(payload: CreateCompanyDto): Promise<CompanyDto> {
    const { data } = await apiClient.post<CompanyDto>("/api/Companies", payload);
    return data;
  },

  async updateTin(companyId: number, tin: string, licenseNo?: string): Promise<CompanyDto> {
    const { data } = await apiClient.put<CompanyDto>(
      `/api/Companies/${companyId}/tin`,
      { tin, businessLicenseNumber: licenseNo ?? null }
    );
    return data;
  },
};