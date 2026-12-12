// ---------- Auth ----------
export interface LoginRequest {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface AuthUser {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  isEmailVerified?: boolean;
  isPhoneNumberVerified?: boolean;
  isBlocked?: boolean;
  companyId?: number | null;
  companyName?: string;
  roles?: string[];
}

export interface LoginResponse {
  token: string;
  refreshToken?: string;
  expiresIn?: number;
  tokenType?: string;
  user: AuthUser;
}

export interface RegisterRequest {
  firstName?: string | null;
  lastName?: string | null;
  email: string;
  password: string;
  confirmPassword: string;
  phoneNumber?: string | null;
  role: string;
  companyId?: number | null;
  tin?: string | null;
  licenseNo?: string | null;
  businessNameEnglish?: string | null;
  sector?: string | null;
  address?: string | null;
  registeredDate?: string | null;
  managerName?: string | null;
  managerNameAmharic?: string | null;
  phoneFromLicense?: string | null;
  capital?: number | null;
}

export interface RegisterResponse {
  message: string;
  user: AuthUser;
  token: string;
  refreshToken: string;
  expiresIn: number;
}

// ---------- Users ----------
export interface UserSummary {
  id: number;
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  email: string;
  isEmailVerified?: boolean;
  isPhoneNumberVerified?: boolean;
  isBlocked?: boolean;
  companyId?: number | null;
  companyName?: string;
  roles?: string[];
}

// ---------- Companies ----------
export interface CompanyLocation {
  id: number;
  name?: string;
  address?: string;
  [key: string]: unknown;
}

export interface CompanyDto {
  id: number;
  name: string;
  description?: string | null;
  businessType?: string | null;
  tin?: string;
  businessLicenseNumber?: string;
  yearsInBusiness?: number;
  website?: string | null;
  establishedDate?: string;
  verificationStatus?: string;
  rating?: number;
  totalReviews?: number;
  defaultLocationId?: number | null;
  locations?: CompanyLocation[] | null;
}

export interface CreateCompanyLocationDto {
  address?: string;
  city?: string;
  country?: string;
  postalCode?: string;
  isDefault?: boolean;
  [key: string]: unknown;
}

export interface CreateCompanyDto {
  name: string;
  description?: string | null;
  businessType?: string | null;
  tin: string;
  businessLicenseNumber: string;
  yearsInBusiness: number;
  website?: string | null;
  establishedDate: string;
  locations?: CreateCompanyLocationDto[] | null;
}

// ---------- Dashboard ----------
export interface DashboardStats {
  totalUsers: number;
  totalBuyers: number;
  totalSuppliers: number;
  totalAdmins: number;
  blockedUsers: number;
  newUsersToday: number;
  newUsersThisWeek: number;
  newUsersThisMonth: number;
  totalCompanies: number;
  totalProducts: number;
  totalCategories: number;
  totalOrders: number;
  totalRFQs: number;
  totalQuotes: number;
}