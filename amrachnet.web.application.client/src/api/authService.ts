import { apiClient, tokenStore } from "./apiClient";
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "@/types/api";

function compact<T extends Record<string, unknown>>(obj: T): Partial<T> {
  const out: Partial<T> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (value !== null && value !== undefined) {
      out[key as keyof T] = value as T[keyof T];
    }
  }
  return out;
}

export const authService = {
  async login(req: LoginRequest) {
    const { data } = await apiClient.post<LoginResponse>("/api/Auth/login", {
      email: req.email,
      password: req.password,
    });
    const remember = !!req.rememberMe;
    tokenStore.set(data.token, remember);
    if (data.refreshToken) tokenStore.setRefresh(data.refreshToken, remember);
    return { token: data.token, user: data.user };
  },

  async register(req: RegisterRequest): Promise<RegisterResponse> {
    const payload = compact({
      // Discriminator — "TinLookup" | "Manual"
      path: req.path,

      // Common user fields
      firstName: req.firstName,
      lastName: req.lastName,
      email: req.email,
      password: req.password,
      confirmPassword: req.confirmPassword,
      phoneNumber: req.phoneNumber,
      role: req.role,
      companyId: req.companyId,

      // Path A (TIN lookup) fields
      tin: req.tin,
      licenseNo: req.licenseNo,
      businessNameEnglish: req.businessNameEnglish,
      sector: req.sector,
      address: req.address,
      registeredDate: req.registeredDate,
      managerName: req.managerName,
      managerNameAmharic: req.managerNameAmharic,
      phoneFromLicense: req.phoneFromLicense,
      capital: req.capital,

      // Path B (manual) fields
      name: req.name,
      ownerName: req.ownerName,
      businessLicenseNumber: req.businessLicenseNumber,
      businessType: req.businessType,
      description: req.description,
      city: req.city,
    });

    const { data } = await apiClient.post<RegisterResponse>(
      "/api/Auth/register",
      payload
    );
    return data;
  },

  async me(): Promise<AuthUser> {
    const { data } = await apiClient.get<AuthUser>("/api/Auth/me");
    return data;
  },

  logout() {
    tokenStore.clear();
  },
};