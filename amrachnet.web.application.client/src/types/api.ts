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
  // Required user fields
  email: string;
  password: string;
  confirmPassword: string;
  role: string;

  // Optional user fields
  firstName?: string;
  lastName?: string;
  phoneNumber?: string;

  // Optional company link — buyer signup omits this
  companyId?: number | null;

  // Path discriminator — "TinLookup" or "Manual"
  path?: "TinLookup" | "Manual";

  // Path A (TIN lookup) fields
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

  // Path B (manual) company fields
  name?: string | null;
  ownerName?: string | null;
  businessLicenseNumber?: string | null;
  businessType?: string | null;
  description?: string | null;
  city?: string | null;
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
  ownerName?: string | null;
  description?: string | null;
  businessType?: string | null;
  tin?: string | null;
  businessLicenseNumber?: string | null;
  yearsInBusiness?: number;
  website?: string | null;
  establishedDate?: string;
  verificationStatus: number;
  verificationNotes?: string | null;
  verifiedAt?: string | null;
  rating?: number;
  totalReviews?: number;
  defaultLocationId?: number | null;
  locations?: Array<{
    id: number;
    companyId?: number;
    city?: string | null;
    address?: string | null;
  }>;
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

// ============================================================
// Generated-type intersections
// ============================================================
// OpenAPI underspecifies `id` as optional on DTOs that come from ASP.NET
// int Ids (no [Required] attribute → swagger emits `id?: number`).
// The server always returns it, so we intersect with `{ id: number }` to
// restore non-optionality on the client.
//
// When the backend adds [Required] to DTO Ids and regenerates swagger,
// delete this section and alias directly to `Schemas["XDto"]`.

import type { components } from "./generated";

type Schemas = components["schemas"];

/**
 * Server-returned user. Same shape as UserDto from /api/Auth/me and
 * /api/Users, with `id` guaranteed present.
 */
export type UserDto = Schemas["UserDto"] & { id: number };

/**
 * Server-returned product. Use instead of the hand-rolled `Product` in
 * src/types/product.ts when `id` is passed to a mutation.
 */
export type ProductDto = Schemas["ProductDto"] & { id: number };

/**
 * Server-returned category. Intersected for the same reason.
 */
export type CategoryDto = Schemas["CategoryDto"] & { id: number };

/**
 * Server-returned company. Named `CompanyDtoGenerated` to avoid colliding
 * with the hand-rolled `CompanyDto` above. Once the hand-rolled version is
 * retired, rename this to `CompanyDto`.
 */
export type CompanyDtoGenerated = Schemas["CompanyDto"] & { id: number };