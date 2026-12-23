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
// ── Reports ────────────────────────────────────────────────────────────

export interface FunnelReport {
  rfqCount: number;
  quoteCount: number;
  orderCount: number;
  rfqToQuoteRate: number;   // 0..1
  quoteToOrderRate: number; // 0..1
}

export interface TopSupplier {
  companyId: number;
  name: string;
  ownerName?: string | null;
  rating: number;
  totalReviews: number;
  productCount: number;
  orderCount: number;
  responseTimeHours: number;
}

export interface GrowthDay {
  date: string;   // ISO date string (from C# DateTime.Date)
  count: number;
}

export interface GrowthReport {
  days: number;
  totalNew: number;
  perDay: GrowthDay[];
}

export interface ConflictReport {
  rejectedCompanies: Array<{
    id: number;
    name: string;
    ownerName?: string | null;
    verificationNotes?: string | null;
  }>;
  blockedUsers: Array<{
    id: number;
    email: string;
    firstName: string;
    lastName: string;
    lastUpdatedAt?: string | null;
  }>;
  lowRatedReviews: number;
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
  async getFunnel(): Promise<FunnelReport> {
  const { data } = await apiClient.get<FunnelReport>("/api/admin/reports/funnel");
  return data;
},

async getTopSuppliers(): Promise<TopSupplier[]> {
  const { data } = await apiClient.get<TopSupplier[]>("/api/admin/reports/top-suppliers");
  return data;
},

async getGrowth(days = 30): Promise<GrowthReport> {
  const { data } = await apiClient.get<GrowthReport>("/api/admin/reports/growth", {
    params: { days },
  });
  return data;
},

async getConflicts(): Promise<ConflictReport> {
  const { data } = await apiClient.get<ConflictReport>("/api/admin/reports/conflicts");
  return data;
},
};