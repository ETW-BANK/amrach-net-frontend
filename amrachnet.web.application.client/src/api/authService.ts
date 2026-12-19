import { apiClient, tokenStore } from "./apiClient";
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "@/types/api";

/**
 * Strip null and undefined values from a plain object.
 * Used so we don't send `companyId: null` when the user didn't select one,
 * or `tin: null` for buyer signups.
 */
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
    // Only send fields that have a value — omit null/undefined.
    // This way:
    //   - Buyer signup sends { firstName, ..., role: "Buyer" } — no companyId, no tin
    //   - Supplier signup sends { firstName, ..., role: "Supplier", tin, licenseNo, ... } — no companyId
    //   - If a field is required by the backend, its absence will surface as a 400 with a clear message
    const payload = compact({
      firstName: req.firstName,
      lastName: req.lastName,
      email: req.email,
      password: req.password,
      confirmPassword: req.confirmPassword,
      phoneNumber: req.phoneNumber,
      role: req.role,
      companyId: req.companyId,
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