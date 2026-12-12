import { apiClient } from "./apiClient";

export interface LicenseSummary {
  licenseNo: string;
  mainGuid: string;
  businessName: string;
  legalStatus: string;
  issuedDate: string;
  expiryDate: string;
}

export const licenseService = {
  async lookupByTin(tin: string): Promise<LicenseSummary[]> {
    const { data } = await apiClient.get<LicenseSummary[]>(
      `/api/SupplierVerification/lookup`,
      { params: { tin } }
    );
    return data;
  },
};