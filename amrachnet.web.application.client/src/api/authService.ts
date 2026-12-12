import { apiClient, tokenStore } from "./apiClient";
import type {
  AuthUser,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RegisterResponse,
} from "@/types/api";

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
  const { data } = await apiClient.post<RegisterResponse>("/api/Auth/register", {
    firstName: req.firstName ?? null,
    lastName: req.lastName ?? null,
    email: req.email,
    password: req.password,
    confirmPassword: req.confirmPassword,
    phoneNumber: req.phoneNumber ?? null,
    role: req.role,
    companyId: req.companyId ?? null,
    tin: req.tin ?? null,
    licenseNo: req.licenseNo ?? null,
    businessNameEnglish: req.businessNameEnglish ?? null,
    sector: req.sector ?? null,
    address: req.address ?? null,
    registeredDate: req.registeredDate ?? null,
    managerName: req.managerName ?? null,
    managerNameAmharic: req.managerNameAmharic ?? null,
    phoneFromLicense: req.phoneFromLicense ?? null,
    capital: req.capital ?? null,
  });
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