import { apiClient } from "./apiClient";

export interface PendingCompanyItem {
  id: number;
  name: string;
  ownerName?: string | null;
  tin?: string | null;
  businessLicenseNumber?: string | null;
  businessType?: string | null;
  description?: string | null;
  city?: string | null;
  verificationStatus: number;
  verificationNotes?: string | null;
  verifiedAt?: string | null;
  createdAt?: string | null;
  locations?: { id: number; city?: string | null; address?: string | null }[];
}

export interface CompanySearchResult {
  items: PendingCompanyItem[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export const adminService = {
  // Pending (UnderReview) — what the admin reviews
  async listPendingCompanies(page = 1, pageSize = 50): Promise<CompanySearchResult> {
    const { data } = await apiClient.get<CompanySearchResult>(
      "/api/admin/companies/pending",
      { params: { page, pageSize } }
    );
    return data;
  },

  // All companies with optional filters
  async listAllCompanies(params?: {
    keyword?: string;
    status?: number;
    page?: number;
    pageSize?: number;
  }): Promise<CompanySearchResult> {
    const { data } = await apiClient.get<CompanySearchResult>(
      "/api/admin/companies",
      { params }
    );
    return data;
  },

  async getCompanyById(id: number): Promise<PendingCompanyItem> {
    const { data } = await apiClient.get<PendingCompanyItem>(
      `/api/admin/companies/${id}`
    );
    return data;
  },

  async verifyCompany(id: number, notes?: string): Promise<PendingCompanyItem> {
    const { data } = await apiClient.post<PendingCompanyItem>(
      `/api/admin/companies/${id}/verify`,
      { notes: notes ?? null }
    );
    return data;
  },

  async rejectCompany(id: number, reason: string): Promise<PendingCompanyItem> {
    const { data } = await apiClient.post<PendingCompanyItem>(
      `/api/admin/companies/${id}/reject`,
      { reason }
    );
    return data;
  },
};