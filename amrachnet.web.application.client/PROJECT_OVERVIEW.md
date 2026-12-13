# AmrachNet Web Client - Technical Report

Report date: 2026-12-13

This report describes the current checked-out repository and the frontend/backend evidence available in it. Source files in Section 2 are snapshots of the current workspace at report generation.

## SECTION 1: Project setup

### 1.1 package.json, dependencies, scripts, and runtime versions

The project manifest is copied in full below. Dependency versions are the semver ranges declared in `package.json`, not a guarantee of the exact versions resolved by every install.

**Runtime and package manager observed in this workspace**

- Node.js: `v22.12.0`
- npm: `10.9.0` (the package scripts were run with npm)
- Bun: not installed/available. A `bun.lock` file is present, alongside `package-lock.json`.

#### package.json

```json
{
  "name": "vite_react_shadcn_ts",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "build:dev": "vite build --mode development",
    "lint": "eslint .",
    "preview": "vite preview",
    "predeploy": "npm run build",
    "deploy": "gh-pages -d dist"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.10.0",
    "@radix-ui/react-accordion": "^1.2.11",
    "@radix-ui/react-alert-dialog": "^1.1.14",
    "@radix-ui/react-aspect-ratio": "^1.1.7",
    "@radix-ui/react-avatar": "^1.1.10",
    "@radix-ui/react-checkbox": "^1.3.2",
    "@radix-ui/react-collapsible": "^1.1.11",
    "@radix-ui/react-context-menu": "^2.2.15",
    "@radix-ui/react-dialog": "^1.1.14",
    "@radix-ui/react-dropdown-menu": "^2.1.15",
    "@radix-ui/react-hover-card": "^1.1.14",
    "@radix-ui/react-label": "^2.1.7",
    "@radix-ui/react-menubar": "^1.1.15",
    "@radix-ui/react-navigation-menu": "^1.2.13",
    "@radix-ui/react-popover": "^1.1.14",
    "@radix-ui/react-progress": "^1.1.7",
    "@radix-ui/react-radio-group": "^1.3.7",
    "@radix-ui/react-scroll-area": "^1.2.9",
    "@radix-ui/react-select": "^2.2.5",
    "@radix-ui/react-separator": "^1.1.7",
    "@radix-ui/react-slider": "^1.3.5",
    "@radix-ui/react-slot": "^1.2.3",
    "@radix-ui/react-switch": "^1.2.5",
    "@radix-ui/react-tabs": "^1.1.12",
    "@radix-ui/react-toast": "^1.2.14",
    "@radix-ui/react-toggle": "^1.1.9",
    "@radix-ui/react-toggle-group": "^1.1.10",
    "@radix-ui/react-tooltip": "^1.2.7",
    "@tanstack/react-query": "^5.83.0",
    "axios": "^1.22.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "cmdk": "^1.1.1",
    "date-fns": "^3.6.0",
    "embla-carousel-react": "^8.6.0",
    "input-otp": "^1.4.2",
    "lucide-react": "^0.462.0",
    "next-themes": "^0.3.0",
    "react": "^18.3.1",
    "react-day-picker": "^8.10.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.93.0",
    "react-resizable-panels": "^2.1.9",
    "react-router-dom": "^6.30.6",
    "react-toastify": "^11.2.0",
    "recharts": "^2.15.4",
    "sonner": "^1.7.4",
    "tailwind-merge": "^2.6.0",
    "tailwindcss-animate": "^1.0.7",
    "vaul": "^0.9.9",
    "zod": "^3.25.76"
  },
  "devDependencies": {
    "@eslint/js": "^9.32.0",
    "@tailwindcss/typography": "^0.5.16",
    "@types/node": "^22.16.5",
    "@types/react": "^18.3.23",
    "@types/react-dom": "^18.3.7",
    "@vitejs/plugin-react-swc": "^3.11.0",
    "autoprefixer": "^10.4.21",
    "eslint": "^9.32.0",
    "eslint-plugin-react-hooks": "^5.2.0",
    "eslint-plugin-react-refresh": "^0.4.20",
    "gh-pages": "^6.3.0",
    "globals": "^15.15.0",
    "lovable-tagger": "^1.1.13",
    "postcss": "^8.5.6",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.8.3",
    "typescript-eslint": "^8.38.0",
    "vite": "^5.4.19"
  }
}
```

### 1.2 Vite, TypeScript, Tailwind, shadcn, and CSS

#### Vite

From `vite.config.js`:

- Production `base`: `/amrach-net-frontend/`
- Non-production `base`: `/`
- Development server port: `8080`; host: `::`
- `@` alias resolves to the client `src/` directory.
- React is compiled with `@vitejs/plugin-react-swc`; `lovable-tagger` is enabled in development mode.

#### TypeScript app paths

`tsconfig.app.json` uses bundler module resolution and maps:

```json
"paths": {
  "@/*": ["./src/*"]
}
```

The config includes `src/`, uses `react-jsx`, targets ES2020, and enables strict mode. The root `tsconfig.json` also maps `@/*` to `./src/*`.

#### Tailwind and components.json

- `tailwind.config.ts` uses class-based dark mode, scans `src/**/*.{ts,tsx}` (and template `pages`, `components`, and `app` paths), uses Inter as the sans-serif font, and maps color utilities to CSS variables from `src/index.css`.
- It defines `lg`, `md`, and `sm` radius tokens and accordion/fade/slide animations. The `tailwindcss-animate` plugin is enabled.
- `components.json` uses the default shadcn style, TSX, CSS variables, `tailwind.config.ts`, and `src/index.css`. It maps `components`, `ui`, `lib`, `hooks`, and `utils` aliases to the `@/` source paths.

#### CSS variables in src/index.css

The following light-theme variables are declared on `:root`:

```css
--background: 0 0% 98%;
--foreground: 220 13% 18%;
--card: 0 0% 100%;
--card-foreground: 220 13% 18%;
--popover: 0 0% 100%;
--popover-foreground: 220 13% 18%;
--primary: 24 95% 53%;
--primary-foreground: 0 0% 100%;
--primary-hover: 24 95% 45%;
--secondary: 220 14% 96%;
--secondary-foreground: 220 13% 18%;
--muted: 220 14% 96%;
--muted-foreground: 220 9% 46%;
--accent: 24 95% 53%;
--accent-foreground: 0 0% 100%;
--destructive: 0 84% 60%;
--destructive-foreground: 0 0% 100%;
--border: 220 13% 91%;
--input: 220 13% 91%;
--ring: 24 95% 53%;
--radius: 0.5rem;
--success: 142 71% 45%;
--success-foreground: 0 0% 100%;
--warning: 38 92% 50%;
--warning-foreground: 0 0% 100%;
--info: 199 89% 48%;
--info-foreground: 0 0% 100%;
--gradient-hero: linear-gradient(135deg, hsl(24 95% 53%) 0%, hsl(30 100% 60%) 100%);
--gradient-card: linear-gradient(180deg, hsl(0 0% 100%) 0%, hsl(220 14% 98%) 100%);
--gradient-trust: linear-gradient(90deg, hsl(142 71% 45%) 0%, hsl(160 84% 39%) 100%);
--shadow-sm: 0 1px 2px 0 hsl(220 13% 18% / 0.05);
--shadow-md: 0 4px 6px -1px hsl(220 13% 18% / 0.1), 0 2px 4px -2px hsl(220 13% 18% / 0.1);
--shadow-lg: 0 10px 15px -3px hsl(220 13% 18% / 0.1), 0 4px 6px -4px hsl(220 13% 18% / 0.1);
--shadow-card: 0 2px 8px hsl(220 13% 18% / 0.08);
--shadow-card-hover: 0 8px 24px hsl(220 13% 18% / 0.12);
--sidebar-background: 0 0% 98%;
--sidebar-foreground: 240 5.3% 26.1%;
--sidebar-primary: 240 5.9% 10%;
--sidebar-primary-foreground: 0 0% 98%;
--sidebar-accent: 240 4.8% 95.9%;
--sidebar-accent-foreground: 240 5.9% 10%;
--sidebar-border: 220 13% 91%;
--sidebar-ring: 24 95% 53%;
```

The `.dark` block overrides these names: `--background`, `--foreground`, `--card`, `--card-foreground`, `--popover`, `--popover-foreground`, `--primary`, `--primary-foreground`, `--secondary`, `--secondary-foreground`, `--muted`, `--muted-foreground`, `--accent`, `--accent-foreground`, `--destructive`, `--destructive-foreground`, `--border`, `--input`, `--ring`, `--sidebar-background`, `--sidebar-foreground`, `--sidebar-primary`, `--sidebar-primary-foreground`, `--sidebar-accent`, `--sidebar-accent-foreground`, `--sidebar-border`, and `--sidebar-ring`. Variables not assigned again in `.dark` retain their `:root` values.

### 1.3 Environment variable names

- No `.env.example` file was found.
- The client source reads `VITE_API_BASE_URL`.
- Vite supplies the built-in `BASE_URL`, used by the router.
- The local `.env` filename exists, but its contents are intentionally not included in this report.
- The ASP.NET launch profile also names `ASPNETCORE_ENVIRONMENT` and `ASPNETCORE_HOSTINGSTARTUPASSEMBLIES`.

No environment variable values are included.

### 1.4 BrowserRouter and GitHub Pages deep links

`src/App.tsx` sets `<BrowserRouter basename={import.meta.env.BASE_URL}>`. Vite sets the production base to `/amrach-net-frontend/` and the development base to `/`.

`public/404.html` contains the GitHub Pages SPA redirect. It preserves one leading path segment (`pathSegmentsToKeep = 1`) and redirects the remaining route through the query string. A matching script in `index.html` restores the requested path before React Router starts. This allows GitHub Pages deep links to return to the client application.

## SECTION 2: Existing code, verbatim

The following source files are reproduced in full, verbatim from the current workspace. The four-backtick fences preserve any triple-backtick content inside a source file.

### `src/api/apiClient.ts`

````ts
import axios, { AxiosError, InternalAxiosRequestConfig } from "axios";

const TOKEN_KEY = "amrach.token";
const REFRESH_KEY = "amrach.refresh";

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY) ?? sessionStorage.getItem(TOKEN_KEY),
  set: (token: string, remember: boolean) => {
    tokenStore.clear();
    (remember ? localStorage : sessionStorage).setItem(TOKEN_KEY, token);
  },
  getRefresh: () => localStorage.getItem(REFRESH_KEY) ?? sessionStorage.getItem(REFRESH_KEY),
  setRefresh: (refresh: string, remember: boolean) => {
    (remember ? localStorage : sessionStorage).setItem(REFRESH_KEY, refresh);
  },
  clear: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(REFRESH_KEY);
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(REFRESH_KEY);
  },
};

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { "Content-Type": "application/json" },
});

apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = tokenStore.get();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

apiClient.interceptors.response.use(
  (res) => res,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      const url = error.config?.url ?? "";
      // Don't verify for auth endpoints — their 401s are legitimate
      if (!url.includes("/Auth/login") && !url.includes("/Auth/logout")) {
        // Ask AuthContext to verify via /me before clearing session
        window.dispatchEvent(new Event("auth:verify"));
      }
    }
    return Promise.reject(error);
  }
);

export function extractApiError(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data as {
      message?: string;
      title?: string;
      detail?: string;
      errors?: Record<string, string[]>;
    } | undefined;
    // .NET ProblemDetails: prefer detail, then validation errors, then message/title
    if (data?.errors) {
      const firstError = Object.values(data.errors)[0]?.[0];
      if (firstError) return firstError;
    }
    return data?.detail || data?.message || data?.title || err.message || "Request failed";
  }
  return err instanceof Error ? err.message : "Unknown error";
}
````

### `src/api/authService.ts`

````ts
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
````

### `src/api/productService.ts`

````ts
import { apiClient } from "./apiClient";
import type {
  Category,
  CreateProductRequest,
  Product,
  UpdateProductRequest,
} from "@/types/product";

export const productService = {
  async listBySupplier(supplierId: number, includeInactive = true): Promise<Product[]> {
    const { data } = await apiClient.get<{ value: Product[]; Count: number } | Product[]>(
      `/api/Product/supplier/${supplierId}`,
      { params: { includeInactive } }
    );
    // Handle both shapes: bare array or { value: [...] }
    if (Array.isArray(data)) return data;
    return data.value ?? [];
  },

  async getById(id: number): Promise<Product> {
    const { data } = await apiClient.get<Product>(`/api/Product/${id}`);
    return data;
  },

  async create(payload: CreateProductRequest): Promise<Product> {
    const { data } = await apiClient.post<Product>("/api/Product", payload);
    return data;
  },

  async update(id: number, payload: UpdateProductRequest): Promise<Product> {
    const { data } = await apiClient.put<Product>(`/api/Product/${id}`, payload);
    return data;
  },

  async remove(id: number): Promise<void> {
    await apiClient.delete(`/api/Product/${id}`);
  },

  async toggleStatus(id: number, isActive: boolean): Promise<void> {
    // Backend expects PATCH with boolean body
    await apiClient.patch(`/api/Product/${id}/toggle-status`, isActive, {
      headers: { "Content-Type": "application/json" },
    });
  },

  async listCategories(): Promise<Category[]> {
    const { data } = await apiClient.get<{ value: Category[]; Count: number } | Category[]>(
      "/api/Category"
    );
    if (Array.isArray(data)) return data;
    return data.value ?? [];
  },
};
````

### `src/api/companyService.ts`

````ts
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
};
````

### `src/api/userService.ts`

````ts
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
````

### `src/api/licenseService.ts`

````ts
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
````

### `src/context/AuthContext.tsx`

````tsx
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { authService } from "@/api/authService";
import { tokenStore } from "@/api/apiClient";
import type { AuthUser, LoginRequest } from "@/types/api";

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (req: LoginRequest) => Promise<AuthUser>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const bootstrap = useCallback(async () => {
    if (!tokenStore.get()) {
      setIsLoading(false);
      return;
    }
    try {
      const me = await authService.me();
      setUser(me);
    } catch {
      tokenStore.clear();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { bootstrap(); }, [bootstrap]);

useEffect(() => {
  const handleVerify = async () => {
    if (!tokenStore.get()) {
      setUser(null);
      return;
    }
    try {
      // Re-verify token validity before logging out
      const me = await authService.me();
      setUser(me);   // Refresh user, stay logged in
    } catch {
      // Token is truly invalid
      tokenStore.clear();
      setUser(null);
    }
  };

  window.addEventListener("auth:verify", handleVerify);
  return () => window.removeEventListener("auth:verify", handleVerify);
}, []);

 const login = useCallback(async (req: LoginRequest): Promise<AuthUser> => {
  const { user } = await authService.login(req);
  const resolved = user ?? (await authService.me());
  setUser(resolved);
  return resolved;
}, []);

  const logout = useCallback(() => {
    authService.logout();
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, isAuthenticated: !!user, isLoading, login, logout }),
    [user, isLoading, login, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
````

### `src/context/ProtectedRoute.tsx`

````tsx
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

export default function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  if (isLoading) {
    return <div className="flex h-screen items-center justify-center">Loading…</div>;
  }
  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }
  return <Outlet />;
}
````

### `src/components/RequireRole.tsx`

````tsx
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { hasRole, homeRouteFor } from "@/lib/roles";

interface RequireRoleProps {
  roles: string[];
}

/**
 * Wraps routes requiring specific roles.
 * - Unauthenticated → /login (handled by ProtectedRoute above it)
 * - Authenticated but lacks every role → redirected to their home route
 */
export default function RequireRole({ roles }: RequireRoleProps) {
  const { user } = useAuth();

  const allowed = roles.some((r) => hasRole(user, r));
  if (!allowed) {
    return <Navigate to={homeRouteFor(user)} replace />;
  }

  return <Outlet />;
}
````

### `src/lib/roles.ts`

````ts
import type { AuthUser } from "@/types/api";

export function hasRole(user: AuthUser | null | undefined, role: string): boolean {
  if (!user?.roles) return false;
  return user.roles.some((r) => r.toLowerCase() === role.toLowerCase());
}

export function isAdmin(user: AuthUser | null | undefined): boolean {
  return hasRole(user, "Admin");
}

export function isBuyer(user: AuthUser | null | undefined): boolean {
  return hasRole(user, "Buyer");
}

export function isSupplier(user: AuthUser | null | undefined): boolean {
  return hasRole(user, "Supplier");
}

/** Returns the default landing route after login for a given user. */
export function homeRouteFor(user: AuthUser | null | undefined): string {
  if (isAdmin(user)) return "/dashboard";
  return "/account";
}
````

### `src/lib/utils.ts`

````ts
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
````

### `src/types/api.ts`

````ts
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
````

### `src/types/product.ts`

````ts
export interface Category {
  id: number;
  name: string;
  description?: string | null;
  icon?: string | null;
  parentCategoryId?: number | null;
  parentCategoryName?: string | null;
  attributesJson?: string | null;
  subCategories?: Category[] | null;
  productCount: number;
}

export interface ProductVariant {
  id: number;
  variantName: string;
  specificationsJson?: string | null;
  price: number;
  discountedPrice?: number | null;
  currency: string;
  initialQuantity?: number | null;
}

export interface ProductImage {
  id: number;
  imageUrl: string;
  isPrimary: boolean;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  specifications?: string | null;
  unitOfMeasure: string;
  minimumOrderQuantity: number;
  leadTimeDays: number;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  categoryId: number;
  categoryName: string;
  supplierId: number;
  supplierName: string;
  supplierRating: number;
  variants: ProductVariant[];
  images: ProductImage[];
  minPrice?: number | null;
  maxPrice?: number | null;
  totalStock?: number | null;
}

export interface CreateProductVariantRequest {
  variantName: string;
  specificationsJson?: string | null;
  price: number;
  discountedPrice?: number | null;
  currency: string;
  initialQuantity?: number | null;
}

export interface CreateProductImageRequest {
  imageUrl: string;
  isPrimary: boolean;
}

export interface CreateProductRequest {
  name: string;
  description: string;
  specifications?: string | null;
  unitOfMeasure: string;
  minimumOrderQuantity: number;
  leadTimeDays: number;
  categoryId: number;
  supplierId: number;
  variants: CreateProductVariantRequest[];
  images: CreateProductImageRequest[];
}

export type UpdateProductRequest = CreateProductRequest;
````

### `src/App.tsx`

````tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import ProtectedRoute from "@/context/ProtectedRoute";
import RequireRole from "@/components/RequireRole";
import DashboardLayout from "@/components/layout/DashboardLayout";
import Index from "./pages/index";
import NotFound from "./pages/NotFound";
import Login from "./pages/auth/Login";
import SignUp from "./pages/auth/SignUp";
import PasswordReset from "./pages/auth/PasswordReset";
import Dashboard from "@/components/dashboard/Dashboard";
import Users from "@/components/dashboard/Users";
import Reports from "@/components/dashboard/Reports";
import Settings from "@/components/dashboard/Settings";
import Account from "@/pages/account/Account";
import SupplierVerification from "@/components/dashboard/SupplierVerification";
import SupplierSignUp from "@/pages/auth/SupplierSignUp";
import Products from "@/pages/account/Products";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <AuthProvider>
          <Routes>
            {/* Public */}
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<SignUp />} />
            <Route path="/forgot-password" element={<PasswordReset />} />
            <Route path="/signup/supplier" element={<SupplierSignUp />} />

            {/* Authenticated (any role) */}
            <Route element={<ProtectedRoute />}>
              <Route path="/account" element={<Account />} />
              <Route path="/account/products" element={<Products />} />

              {/* Admin-only dashboard */}
              <Route element={<RequireRole roles={["Admin"]} />}>
                <Route path="/dashboard" element={<DashboardLayout />}>
                  <Route index element={<Dashboard />} />
                  <Route path="users" element={<Users />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="settings" element={<Settings />} />
                  <Route path="/dashboard/supplier-verification" element={<SupplierVerification />} />
                </Route>
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
````

### `src/main.tsx`

````tsx
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Root element not found");
}

createRoot(rootElement).render(<App />);
````

### `src/components/layout/Header.tsx`

````tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ShoppingCart, User, ChevronDown, Menu, Globe, MessageCircle, Heart, X, LayoutDashboard, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { BrandLogo } from "@/components/layout/BrandLogo";

const categories = [
  "All Categories",
  "Consumer Electronics",
  "Apparel & Accessories",
  "Home & Garden",
  "Sports & Entertainment",
  "Automobiles & Motorcycles",
  "Machinery",
  "Beauty & Health",
];

export const Header = () => {
  const [selectedCategory, setSelectedCategory] = useState("All Categories");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const handleAuthClick = () => {
    if (isAuthenticated) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsMobileMenuOpen(false);
    navigate("/");
  };

  return (
    <header className="sticky top-0 z-50 bg-card shadow-card">
      {/* Top Bar - Hidden on mobile */}
      <div className="border-b border-border hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="flex items-center gap-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Buyer Central
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Sell on Marketplace
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Help
              </a>
            </div>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                <Globe className="h-4 w-4" />
                <span>English-USD</span>
              </button>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
                Ship to: United States
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-2 md:gap-8">
          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>

          {/* Logo */}
          <BrandLogo className="flex-shrink-0" />

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-3xl">
            <div className="flex w-full">
              {/* Category Dropdown */}
              <div className="relative">
                <button
                  className="flex items-center gap-2 h-11 px-4 bg-secondary border border-r-0 border-input rounded-l-md hover:bg-muted transition-colors"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  <span className="text-sm whitespace-nowrap">{selectedCategory}</span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
                {isMenuOpen && (
                  <div className="absolute top-full left-0 w-64 bg-card border border-border rounded-md shadow-lg mt-1 py-2 z-50">
                    {categories.map((cat) => (
                      <button
                        key={cat}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-muted hover:text-primary transition-colors"
                        onClick={() => {
                          setSelectedCategory(cat);
                          setIsMenuOpen(false);
                        }}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Search Input */}
              <Input
                type="text"
                placeholder="Search products, suppliers, or categories..."
                className="h-11 rounded-none border-input focus-visible:ring-primary"
              />

              {/* Search Button */}
              <Button variant="search" size="lg" className="h-11">
                <Search className="h-5 w-5" />
                <span className="hidden sm:inline">Search</span>
              </Button>
            </div>
          </div>

          {/* Right Actions - Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <button className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors">
              <MessageCircle className="h-6 w-6" />
              <span className="text-xs mt-1">Messages</span>
            </button>
            <button className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors">
              <Heart className="h-6 w-6" />
              <span className="text-xs mt-1">Favorites</span>
            </button>
            <button className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors relative">
              <ShoppingCart className="h-6 w-6" />
              <span className="text-xs mt-1">Cart</span>
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                3
              </span>
            </button>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Button variant="hero" size="default" onClick={() => navigate("/dashboard")}>
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Button>
                <Button variant="outline" size="default" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button variant="hero" size="default" onClick={handleAuthClick}>
                <User className="h-4 w-4" />
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Actions - Simplified */}
          <div className="flex md:hidden items-center gap-3 ml-auto">
            <button className="relative">
              <ShoppingCart className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center text-[10px]">
                3
              </span>
            </button>
            <Button variant="hero" size="sm" onClick={handleAuthClick}>
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden mt-3">
          <div className="flex">
            <Input
              type="text"
              placeholder="Search..."
              className="h-10 rounded-l-md border-input"
            />
            <Button variant="search" size="default" className="h-10 rounded-r-md rounded-l-none">
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Category Navigation - Desktop */}
      <div className="border-t border-border bg-card hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-8 h-12 overflow-x-auto">
            <button className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors whitespace-nowrap">
              <Menu className="h-4 w-4" />
              All Categories
            </button>
            {["Hot Deals", "Top Ranking", "New Arrivals", "Trade Assurance", "Ready to Ship", "Logistics"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-muted-foreground hover:text-primary transition-colors whitespace-nowrap"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <>
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          {/* Drawer */}
          <div className="fixed left-0 top-0 bottom-0 w-80 bg-card z-50 shadow-xl md:hidden overflow-y-auto">
            <div className="p-4">
              {/* Close Button */}
              <button
                className="absolute top-4 right-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>

              {/* Logo */}
              <div className="mb-6">
                <BrandLogo />
              </div>

              {/* Sign In / Dashboard */}
              {isAuthenticated ? (
                <div className="space-y-2 mb-6">
                  <Button variant="hero" className="w-full" onClick={() => { navigate("/dashboard"); setIsMobileMenuOpen(false); }}>
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    Dashboard
                  </Button>
                  <Button variant="outline" className="w-full" onClick={handleLogout}>
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Button variant="hero" className="w-full mb-6" onClick={handleAuthClick}>
                  <User className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              )}

              {/* Navigation Links */}
              <nav className="space-y-4">
                <div className="border-b border-border pb-4">
                  <h3 className="font-semibold mb-2">Quick Links</h3>
                  <a href="#" className="block py-2 text-muted-foreground hover:text-primary transition-colors">
                    Buyer Central
                  </a>
                  <a href="#" className="block py-2 text-muted-foreground hover:text-primary transition-colors">
                    Sell on Marketplace
                  </a>
                  <a href="#" className="block py-2 text-muted-foreground hover:text-primary transition-colors">
                    Help
                  </a>
                </div>

                <div className="border-b border-border pb-4">
                  <h3 className="font-semibold mb-2">Categories</h3>
                  {["Hot Deals", "Top Ranking", "New Arrivals", "Trade Assurance", "Ready to Ship", "Logistics"].map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="block py-2 text-muted-foreground hover:text-primary transition-colors"
                    >
                      {item}
                    </a>
                  ))}
                </div>

                <div className="border-b border-border pb-4">
                  <h3 className="font-semibold mb-2">My Account</h3>
                  <button className="flex items-center gap-2 py-2 w-full text-left text-muted-foreground hover:text-primary transition-colors">
                    <MessageCircle className="h-5 w-5" />
                    Messages
                  </button>
                  <button className="flex items-center gap-2 py-2 w-full text-left text-muted-foreground hover:text-primary transition-colors">
                    <Heart className="h-5 w-5" />
                    Favorites
                  </button>
                  <button className="flex items-center gap-2 py-2 w-full text-left text-muted-foreground hover:text-primary transition-colors">
                    <ShoppingCart className="h-5 w-5" />
                    Cart (3)
                  </button>
                </div>

                <div>
                  <button className="flex items-center gap-2 py-2 text-muted-foreground hover:text-primary transition-colors">
                    <Globe className="h-5 w-5" />
                    English-USD
                  </button>
                  <a href="#" className="block py-2 text-muted-foreground hover:text-primary transition-colors">
                    Ship to: United States
                  </a>
                </div>
              </nav>
            </div>
          </div>
        </>
      )}
    </header>
  );
};
````

### `src/components/layout/DashboardLayout.tsx`

````tsx
import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import { LayoutDashboard, Users, BarChart3, Settings, LogOut, ArrowLeft, ShieldCheck } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/layout/BrandLogo";

const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/dashboard/users", label: "Users", icon: Users },
  { to: "/dashboard/supplier-verification", label: "Verify Suppliers", icon: ShieldCheck }, // <-- NEW LINK
  { to: "/dashboard/reports", label: "Reports", icon: BarChart3 },
  { to: "/dashboard/settings", label: "Settings", icon: Settings },
];

export default function DashboardLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  return (
    <div className="min-h-screen grid grid-cols-[240px_1fr]">
      <aside className="border-r bg-muted/30 p-4 flex flex-col gap-2">
        <div className="px-2 py-2 flex items-center justify-between">
          <BrandLogo />
        </div>

        <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground px-2 py-1 rounded-md hover:bg-accent">
          <ArrowLeft className="h-4 w-4" /> Back to storefront
        </Link>

        <div className="border-t my-2" />

        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-2 rounded-md px-3 py-2 text-sm ${
                isActive ? "bg-primary text-primary-foreground" : "hover:bg-accent"
              }`
            }
          >
            <Icon className="h-4 w-4" /> {label}
          </NavLink>
        ))}

        <div className="mt-auto">
          <div className="text-xs text-muted-foreground px-2 pb-2 truncate">
            {user?.email ?? "Signed in"}
          </div>
          <Button variant="outline" className="w-full" onClick={handleLogout}>
            <LogOut className="h-4 w-4 mr-2" /> Logout
          </Button>
        </div>
      </aside>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
````

### `src/components/layout/Footer.tsx`

````tsx
import { Facebook, Twitter, Linkedin, Youtube, Instagram, ChevronDown } from "lucide-react";
import { useState } from "react";

const footerLinks = {
  "Get to Know Us": [
    "About B2B Marketplace",
    "Corporate Responsibility",
    "News Center",
    "Careers",
  ],
  "Source on Our Platform": [
    "Request for Quotation",
    "Membership Program",
    "Logistics Service",
    "Trade Assurance",
  ],
  "Sell on Our Platform": [
    "Start Selling",
    "Seller Central",
    "Become a Verified Supplier",
    "Partnerships",
  ],
  "Trade Services": [
    "Trade Assurance",
    "Business Identity",
    "Logistics",
    "Inspection Service",
  ],
  "Help": [
    "Help Center",
    "Get the App",
    "Chat with Us",
    "Report Abuse",
  ],
};

export const Footer = () => {
  const [openSections, setOpenSections] = useState<string[]>([]);

  const toggleSection = (title: string) => {
    setOpenSections((prev) =>
      prev.includes(title) ? prev.filter((s) => s !== title) : [...prev, title]
    );
  };

  return (
    <footer className="bg-foreground text-secondary">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Desktop Grid */}
        <div className="hidden md:grid grid-cols-2 md:grid-cols-5 gap-8">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-card mb-4">{title}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-card transition-colors"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Mobile Accordion */}
        <div className="md:hidden space-y-2">
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="border-b border-muted-foreground/20">
              <button
                onClick={() => toggleSection(title)}
                className="flex items-center justify-between w-full py-3 text-left"
              >
                <h3 className="font-semibold text-card">{title}</h3>
                <ChevronDown
                  className={`h-5 w-5 text-card transition-transform ${
                    openSections.includes(title) ? "rotate-180" : ""
                  }`}
                />
              </button>
              {openSections.includes(title) && (
                <ul className="space-y-2 pb-3">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-muted-foreground hover:text-card transition-colors block py-1"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>

        {/* App & Social */}
        <div className="mt-8 md:mt-12 pt-6 md:pt-8 border-t border-muted-foreground/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
              <span className="text-sm text-muted-foreground">Follow us:</span>
              <div className="flex items-center gap-3">
                {[Facebook, Twitter, Linkedin, Youtube, Instagram].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="text-muted-foreground hover:text-card transition-colors"
                    aria-label={`Social media link ${i + 1}`}
                  >
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
            <div className="flex flex-col md:flex-row items-center gap-4 w-full md:w-auto">
              <span className="text-sm text-muted-foreground">Download App:</span>
              <div className="flex items-center gap-2">
                <button className="bg-card/10 hover:bg-card/20 text-card px-3 md:px-4 py-2 rounded-md text-xs md:text-sm transition-colors">
                  App Store
                </button>
                <button className="bg-card/10 hover:bg-card/20 text-card px-3 md:px-4 py-2 rounded-md text-xs md:text-sm transition-colors">
                  Google Play
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-muted-foreground/20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
            <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 text-center md:text-left">
              <span>© 2024 B2B Marketplace. All rights reserved.</span>
              <div className="flex items-center gap-3 md:gap-4">
                <a href="#" className="hover:text-card">Privacy Policy</a>
                <a href="#" className="hover:text-card">Terms of Use</a>
                <a href="#" className="hover:text-card">Legal Notice</a>
              </div>
            </div>
           
          </div>
        </div>
      </div>
    </footer>
  );
};
````

### `src/pages/account/Account.tsx`

````tsx
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LogOut, Store, Package, Settings, User as UserIcon } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";

export default function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
  };

  const displayName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.email || "User";

  const isSupplier = user?.roles?.includes("Supplier");

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <BrandLogo />
          <div className="flex items-center gap-3">
            <Link to="/">
              <Button variant="ghost" size="sm">
                <Store className="h-4 w-4 mr-2" /> Storefront
              </Button>
            </Link>
            <Button variant="outline" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4 mr-2" /> Logout
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Welcome, {displayName}</h1>
          <p className="text-sm text-muted-foreground">{user?.email}</p>
          <div className="flex gap-1 pt-1">
            {user?.roles?.map((r) => (
              <Badge key={r} variant="secondary">{r}</Badge>
            ))}
          </div>
        </div>

        {isSupplier && user?.companyName && (
          <Card className="p-6 space-y-2 border-green-600/40 bg-green-600/5">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Your Business</h2>
              <Badge className="bg-green-600 text-white">Verified</Badge>
            </div>
            <div className="grid gap-2 text-sm">
              <div><span className="text-muted-foreground">Company:</span> {user.companyName}</div>
              <div><span className="text-muted-foreground">Company ID:</span> {user.companyId ?? "—"}</div>
            </div>
          </Card>
        )}

        <div className="grid gap-4 md:grid-cols-2">
          {isSupplier && (
            <Card className="p-6 space-y-2">
              <div className="flex items-center gap-2 text-muted-foreground">
                <Package className="h-4 w-4" /> Products
              </div>
              <p className="text-sm">Manage your product listings.</p>
              <Link to="/account/products">
                <Button size="sm">Manage products →</Button>
              </Link>
            </Card>
          )}

          <Card className="p-6 space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <UserIcon className="h-4 w-4" /> Profile
            </div>
            <p className="text-sm">Update your details and password.</p>
            <Link to="/account/profile">
              <Button variant="outline" size="sm">Edit profile →</Button>
            </Link>
          </Card>

          <Card className="p-6 space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Store className="h-4 w-4" /> Browse
            </div>
            <p className="text-sm">Explore the marketplace.</p>
            <Link to="/">
              <Button variant="outline" size="sm">Go to storefront →</Button>
            </Link>
          </Card>

          <Card className="p-6 space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Settings className="h-4 w-4" /> Settings
            </div>
            <p className="text-sm">Account preferences.</p>
            <Link to="/account/settings">
              <Button variant="outline" size="sm">Open settings →</Button>
            </Link>
          </Card>
        </div>
      </main>
    </div>
  );
}
````

### `src/pages/account/Products.tsx`

````tsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { productService } from "@/api/productService";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { ArrowLeft, Plus, Pencil, Trash2, Power } from "lucide-react";
import ProductForm from "@/components/account/ProductForm";
import { BrandLogo } from "@/components/layout/BrandLogo";
import type { Product } from "@/types/product";

export default function Products() {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  // Two different IDs:
  // - companyId: for the LIST endpoint  (/api/Product/supplier/{companyId})
  // - userId:    for CREATE/MUTATE      (backend converts userId → companyId)
  const companyId = user?.companyId ?? 0;
  const userId = user?.id ?? 0;

  const [search, setSearch] = useState("");
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState<Product | null>(null);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["products", companyId],
    queryFn: () => productService.listBySupplier(companyId, true),
    enabled: companyId > 0,
    retry: false,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => productService.remove(id),
    onSuccess: () => {
      toast.success("Product deleted");
      queryClient.invalidateQueries({ queryKey: ["products", companyId] });
      setDeleting(null);
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, isActive }: { id: number; isActive: boolean }) =>
      productService.toggleStatus(id, isActive),
    onSuccess: () => {
      toast.success("Status updated");
      queryClient.invalidateQueries({ queryKey: ["products", companyId] });
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  const products = data ?? [];
  const filtered = search
    ? products.filter((p) =>
        `${p.name} ${p.categoryName}`.toLowerCase().includes(search.toLowerCase())
      )
    : products;

  const openCreate = () => { setEditing(null); setFormOpen(true); };
  const openEdit = (p: Product) => { setEditing(p); setFormOpen(true); };

  if (!companyId) {
    return (
      <div className="min-h-screen flex items-center justify-center p-6">
        <Card className="max-w-md p-6 text-center space-y-3">
          <p>You need a verified company to manage products.</p>
          <Link to="/account"><Button>Back to account</Button></Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <BrandLogo />
          <Link to="/account">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" /> Account
            </Button>
          </Link>
          <span className="font-semibold">My Products</span>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold">Products</h1>
          <div className="flex items-center gap-2">
            <Input
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-xs"
            />
            <Button onClick={openCreate}>
              <Plus className="h-4 w-4 mr-1" /> Add Product
            </Button>
          </div>
        </div>

        {isLoading ? (
          <Skeleton className="h-64 w-full" />
        ) : isError ? (
          <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
            Failed to load products: {(error as Error)?.message ?? "Unknown error"}
          </div>
        ) : filtered.length === 0 ? (
          <Card className="p-8 text-center text-muted-foreground space-y-3">
            <p>No products yet.</p>
            <Button onClick={openCreate}>Add your first product</Button>
          </Card>
        ) : (
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Variants</TableHead>
                  <TableHead>Price range</TableHead>
                  <TableHead>MOQ</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell>{p.categoryName || "—"}</TableCell>
                    <TableCell>{p.variants.length}</TableCell>
                    <TableCell>
                      {p.minPrice != null && p.maxPrice != null
                        ? `${p.minPrice}–${p.maxPrice}`
                        : "—"}
                    </TableCell>
                    <TableCell>{p.minimumOrderQuantity}</TableCell>
                    <TableCell>
                      <Badge variant={p.isActive ? "default" : "secondary"}>
                        {p.isActive ? "Active" : "Inactive"}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Button
                          variant="ghost" size="icon"
                          onClick={() => toggleMutation.mutate({ id: p.id, isActive: !p.isActive })}
                          title="Toggle status"
                        >
                          <Power className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost" size="icon"
                          onClick={() => openEdit(p)}
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost" size="icon"
                          onClick={() => setDeleting(p)}
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4 text-destructive" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        )}
      </main>

      <ProductForm
        key={editing ? `edit-${editing.id}` : "create"}
        open={formOpen}
        onOpenChange={setFormOpen}
        supplierId={userId}
        product={editing}
      />

      <AlertDialog open={!!deleting} onOpenChange={(o) => !o && setDeleting(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete "{deleting?.name}"?</AlertDialogTitle>
            <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleting && deleteMutation.mutate(deleting.id)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Deleting…" : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
````

### `src/components/account/ProductForm.tsx`

````tsx
import { useEffect, useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { productService } from "@/api/productService";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2, Image as ImageIcon } from "lucide-react";
import type { Product } from "@/types/product";

const UNITS = ["piece", "kg", "liter", "meter", "box", "pack", "set"];
const CURRENCIES = ["ETB", "USD", "EUR"];

const variantSchema = z.object({
  variantName: z.string().min(1, "Name required").max(100),
  specificationsJson: z.string().optional(),
  price: z.coerce.number().min(0.01, "Min 0.01"),
  discountedPrice: z.union([z.coerce.number().min(0), z.literal("")]).optional(),
  currency: z.string().min(1),
  initialQuantity: z.coerce.number().int().min(0).optional(),
});

const imageSchema = z.object({
  imageUrl: z.string().url("Must be a valid URL"),
  isPrimary: z.boolean(),
});

const schema = z.object({
  name: z.string().min(2).max(200),
  description: z.string().min(10).max(2000),
  specifications: z.string().max(2000).optional(),
  unitOfMeasure: z.string().min(1),
  minimumOrderQuantity: z.coerce.number().int().min(1),
  leadTimeDays: z.coerce.number().int().min(0),
  categoryId: z.string().min(1, "Select a category"),
  variants: z.array(variantSchema).min(1, "Add at least one variant"),
  images: z.array(imageSchema).optional(),
});
type FormValues = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  supplierId: number;
  product?: Product | null;
}

export default function ProductForm({ open, onOpenChange, supplierId, product }: Props) {
  const queryClient = useQueryClient();
  const isEdit = !!product;
  const [showCreateSuccess, setShowCreateSuccess] = useState(false);

  const categories = useQuery({
    queryKey: ["categories"],
    queryFn: productService.listCategories,
    enabled: open,
    retry: false,
  });

  const {
    register, handleSubmit, setValue, watch, reset, control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: product
      ? {
          name: product.name,
          description: product.description,
          specifications: product.specifications ?? "",
          unitOfMeasure: product.unitOfMeasure,
          minimumOrderQuantity: product.minimumOrderQuantity,
          leadTimeDays: product.leadTimeDays,
          categoryId: String(product.categoryId),
          variants: product.variants.map((v) => ({
            variantName: v.variantName,
            specificationsJson: v.specificationsJson ?? "",
            price: v.price,
            discountedPrice: v.discountedPrice ?? undefined,
            currency: v.currency,
            initialQuantity: v.initialQuantity ?? undefined,
          })),
          images: product.images.map((i) => ({
            imageUrl: i.imageUrl,
            isPrimary: i.isPrimary,
          })),
        }
      : {
          unitOfMeasure: "piece",
          minimumOrderQuantity: 1,
          leadTimeDays: 1,
          variants: [{ variantName: "Standard", currency: "ETB", price: 0 }],
          images: [],
        },
  });

  // Reset when product/open changes
  useEffect(() => {
    if (!open) return;
    // Optionally re-init form for edit → handled by form `defaultValues` in key
  }, [open]);

  const variantsArray = useFieldArray({ control, name: "variants" });
  const imagesArray = useFieldArray({ control, name: "images" });

  const mutation = useMutation({
    mutationFn: async (v: FormValues) => {
      const payload = {
        name: v.name,
        description: v.description,
        specifications: v.specifications || null,
        unitOfMeasure: v.unitOfMeasure,
        minimumOrderQuantity: v.minimumOrderQuantity,
        leadTimeDays: v.leadTimeDays,
        categoryId: Number(v.categoryId),
        supplierId,
        variants: v.variants.map((vr) => ({
          variantName: vr.variantName,
          specificationsJson: vr.specificationsJson || null,
          price: vr.price,
          discountedPrice:
            typeof vr.discountedPrice === "number" ? vr.discountedPrice : null,
          currency: vr.currency,
          initialQuantity:
            typeof vr.initialQuantity === "number" ? vr.initialQuantity : null,
        })),
        images: (v.images ?? []).map((img) => ({
          imageUrl: img.imageUrl,
          isPrimary: img.isPrimary,
        })),
      };
      return isEdit
        ? productService.update(product!.id, payload)
        : productService.create(payload);
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["products"] });
      reset();
      if (isEdit) {
        toast.success("Product updated");
        onOpenChange(false);
      } else {
        toast.success("Product created");
        setShowCreateSuccess(true);
      }
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  const unit = watch("unitOfMeasure");
  const categoryId = watch("categoryId");

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) setShowCreateSuccess(false);
        onOpenChange(nextOpen);
      }}
    >
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        {showCreateSuccess && (
          <>
            <DialogHeader>
              <DialogTitle>Product added</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <p className="text-center text-muted-foreground">
                Your product was added. Would you like to add another?
              </p>
              <div className="flex flex-col gap-2">
                <Button
                  type="button"
                  onClick={() => {
                    reset();
                    setShowCreateSuccess(false);
                  }}
                >
                  <Plus className="h-4 w-4 mr-2" /> Add another product
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => {
                    setShowCreateSuccess(false);
                    onOpenChange(false);
                  }}
                >
                  Done — view products
                </Button>
              </div>
            </div>
          </>
        )}
        <DialogHeader className={showCreateSuccess ? "hidden" : undefined}>
          <DialogTitle>{isEdit ? "Edit product" : "Add product"}</DialogTitle>
        </DialogHeader>
        <form
          onSubmit={handleSubmit((v) => mutation.mutate(v))}
          className={`space-y-4${showCreateSuccess ? " hidden" : ""}`}
        >
          <div className="grid grid-cols-2 gap-3">
            <Field label="Name" error={errors.name?.message}>
              <Input {...register("name")} placeholder="Cotton T-Shirt" />
            </Field>
            <Field label="Category" error={errors.categoryId?.message}>
              <Select
                value={categoryId ?? ""}
                onValueChange={(v) => setValue("categoryId", v)}
              >
                <SelectTrigger>
                  <SelectValue placeholder={categories.isLoading ? "Loading…" : "Select"} />
                </SelectTrigger>
                <SelectContent>
                  {categories.data?.map((c) => (
                    <SelectItem key={c.id} value={String(c.id)}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </Field>
          </div>

          <Field label="Description" error={errors.description?.message}>
            <Textarea rows={2} {...register("description")} />
          </Field>

          <Field label="Specifications (optional)">
            <Textarea rows={2} {...register("specifications")} />
          </Field>

          <div className="grid grid-cols-3 gap-3">
            <Field label="Unit" error={errors.unitOfMeasure?.message}>
              <Select value={unit ?? ""} onValueChange={(v) => setValue("unitOfMeasure", v)}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {UNITS.map((u) => <SelectItem key={u} value={u}>{u}</SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
            <Field label="MOQ" error={errors.minimumOrderQuantity?.message}>
              <Input type="number" min={1} {...register("minimumOrderQuantity")} />
            </Field>
            <Field label="Lead time (days)" error={errors.leadTimeDays?.message}>
              <Input type="number" min={0} {...register("leadTimeDays")} />
            </Field>
          </div>

          {/* Variants */}
          <Card className="p-3 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">Variants</h3>
              <Button
                type="button" variant="outline" size="sm"
                onClick={() => variantsArray.append({ variantName: "", currency: "ETB", price: 0 })}
              >
                <Plus className="h-3 w-3 mr-1" /> Add variant
              </Button>
            </div>
            {variantsArray.fields.map((field, idx) => (
              <Card key={field.id} className="p-3 space-y-2">
                <div className="grid grid-cols-2 gap-2">
                  <Field label="Variant name" error={errors.variants?.[idx]?.variantName?.message}>
                    <Input {...register(`variants.${idx}.variantName`)} placeholder="Small / Red" />
                  </Field>
                  <Field label="Specs (optional)">
                    <Input {...register(`variants.${idx}.specificationsJson`)} />
                  </Field>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  <Field label="Price" error={errors.variants?.[idx]?.price?.message}>
                    <Input type="number" step="0.01" {...register(`variants.${idx}.price`)} />
                  </Field>
                  <Field label="Discounted">
                    <Input type="number" step="0.01" {...register(`variants.${idx}.discountedPrice`)} />
                  </Field>
                  <Field label="Currency">
                    <select
                      {...register(`variants.${idx}.currency`)}
                      className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    >
                      {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </Field>
                  <Field label="Qty">
                    <Input type="number" min={0} {...register(`variants.${idx}.initialQuantity`)} />
                  </Field>
                </div>
                {variantsArray.fields.length > 1 && (
                  <Button
                    type="button" variant="ghost" size="sm"
                    onClick={() => variantsArray.remove(idx)}
                  >
                    <Trash2 className="h-3 w-3 mr-1" /> Remove variant
                  </Button>
                )}
              </Card>
            ))}
          </Card>

          {/* Images */}
          <Card className="p-3 space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-medium flex items-center gap-1">
                <ImageIcon className="h-4 w-4" /> Images (optional)
              </h3>
              <Button
                type="button" variant="outline" size="sm"
                onClick={() => imagesArray.append({ imageUrl: "", isPrimary: false })}
              >
                <Plus className="h-3 w-3 mr-1" /> Add image
              </Button>
            </div>
            {imagesArray.fields.length === 0 && (
              <p className="text-xs text-muted-foreground">
                Paste image URLs from any host (no file upload yet).
              </p>
            )}
            {imagesArray.fields.map((field, idx) => (
              <div key={field.id} className="flex gap-2 items-end">
                <Field label="Image URL" error={errors.images?.[idx]?.imageUrl?.message}>
                  <Input {...register(`images.${idx}.imageUrl`)} placeholder="https://…" />
                </Field>
                <label className="flex items-center gap-1 text-xs pb-3">
                  <input type="checkbox" {...register(`images.${idx}.isPrimary`)} />
                  Primary
                </label>
                <Button
                  type="button" variant="ghost" size="icon"
                  onClick={() => imagesArray.remove(idx)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            ))}
          </Card>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? "Saving…" : isEdit ? "Save changes" : "Create product"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function Field({
  label, error, children,
}: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <Label>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}
````

### `src/pages/auth/Login.tsx`

````tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { homeRouteFor } from "@/lib/roles";
import { BrandLogo } from "@/components/layout/BrandLogo";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});
type FormValues = z.infer<typeof schema>;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation() as { state?: { from?: string } };

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { rememberMe: true },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const loggedInUser = await login(values);
      toast.success("Welcome back");

      // If a ProtectedRoute sent us here, honor that target;
      // otherwise send to the user's role-based home.
      const target = location.state?.from ?? homeRouteFor(loggedInUser);
      navigate(target, { replace: true });
    } catch (err) {
      toast.error(extractApiError(err));
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-6">
      <BrandLogo />
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold">Sign in</h1>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" {...register("password")} />
          {errors.password && (
            <p className="text-sm text-destructive">{errors.password.message}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="rememberMe"
            defaultChecked
            onCheckedChange={(v) => setValue("rememberMe", v === true)}
          />
          <Label htmlFor="rememberMe">Remember me</Label>
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in"}
        </Button>

        <div className="text-sm text-center text-muted-foreground">
          <Link to="/forgot-password" className="underline">Forgot password?</Link>
          {" · "}
          <Link to="/signup" className="underline">Create account</Link>
        </div>
      </form>
    </div>
  );
}
````

### `src/pages/auth/PasswordReset.tsx`

````tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { BrandLogo } from "@/components/layout/BrandLogo";

export default function PasswordReset() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-6">
      <BrandLogo />
      <form className="w-full max-w-sm space-y-4" onSubmit={(e) => e.preventDefault()}>
        <h1 className="text-2xl font-semibold">Reset password</h1>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <Button type="submit" className="w-full">Send reset link</Button>
        <p className="text-sm text-center text-muted-foreground">
          <Link to="/login" className="underline">Back to sign in</Link>
        </p>
      </form>
    </div>
  );
}
````

### `src/components/dashboard/Users.tsx`

````tsx
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { userService } from "@/api/userService";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import type { UserSummary } from "@/types/api";

export default function Users() {
  const [search, setSearch] = useState("");

  const { data, isLoading, isError, error } = useQuery<UserSummary[]>({
    queryKey: ["users"],
    queryFn: () => userService.list(),
    retry: false,
  });

  const users = data ?? [];
  const filtered = search
    ? users.filter((u) =>
        `${u.firstName ?? ""} ${u.lastName ?? ""} ${u.email ?? ""}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : users;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Users</h1>
        <Input
          placeholder="Search users…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : isError ? (
        <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
          Failed to load users: {(error as Error)?.message ?? "Unknown error"}
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Roles</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  {`${u.firstName ?? ""} ${u.lastName ?? ""}`.trim() || "—"}
                </TableCell>
                <TableCell>{u.email ?? "—"}</TableCell>
                <TableCell>{u.phoneNumber ?? "—"}</TableCell>
                <TableCell>{u.companyName || "—"}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {u.roles && u.roles.length > 0
                      ? u.roles.map((r) => (
                          <Badge key={r} variant="secondary">
                            {r}
                          </Badge>
                        ))
                      : "—"}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={u.isBlocked ? "destructive" : "default"}>
                    {u.isBlocked ? "Blocked" : "Active"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </div>
  );
}
````

### `src/components/home/ProductCard.tsx`

````tsx
import { Star, Shield, Truck } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    image: string;
    price: string;
    minOrder: string;
    supplier: string;
    rating: number;
    reviews: number;
    verified: boolean;
    shipping: string;
  };
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <a
      href="#"
      className="group bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.verified && (
          <Badge className="absolute top-2 left-2 bg-success text-success-foreground text-xs">
            <Shield className="h-3 w-3 mr-1" />
            Verified
          </Badge>
        )}
      </div>

      {/* Content */}
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors mb-2">
          {product.name}
        </h3>

        {/* Price */}
        <div className="mb-2">
          <span className="text-lg font-bold text-primary">{product.price}</span>
          <span className="text-xs text-muted-foreground ml-2">/ piece</span>
        </div>

        {/* Min Order */}
        <p className="text-xs text-muted-foreground mb-3">
          Min. order: {product.minOrder}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(product.rating)
                    ? "text-warning fill-warning"
                    : "text-muted"
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">
            {product.rating} ({product.reviews})
          </span>
        </div>

        {/* Supplier & Shipping */}
        <div className="mt-auto pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground mb-1">{product.supplier}</p>
          <div className="flex items-center gap-1 text-xs text-success">
            <Truck className="h-3 w-3" />
            {product.shipping}
          </div>
        </div>
      </div>
    </a>
  );
};
````

### `src/components/home/FeaturedProducts.tsx`

````tsx
import { ArrowRight, Flame } from "lucide-react";
import { ProductCard } from "./ProductCard";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: 1,
    name: "Wireless Bluetooth Earbuds TWS Noise Cancelling Headphones",
    image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop",
    price: "$5.99 - $12.99",
    minOrder: "100 pieces",
    supplier: "Shenzhen Audio Co., Ltd",
    rating: 4.8,
    reviews: 2543,
    verified: true,
    shipping: "Ready to Ship",
  },
  {
    id: 2,
    name: "Smart Watch Fitness Tracker Heart Rate Monitor Waterproof",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=300&fit=crop",
    price: "$8.50 - $15.00",
    minOrder: "50 pieces",
    supplier: "Guangzhou Tech Ltd",
    rating: 4.6,
    reviews: 1876,
    verified: true,
    shipping: "3-Day Delivery",
  },
  {
    id: 3,
    name: "Portable Power Bank 20000mAh Fast Charging USB-C",
    image: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=400&h=300&fit=crop",
    price: "$7.20 - $11.50",
    minOrder: "100 pieces",
    supplier: "Dongguan Power Co.",
    rating: 4.9,
    reviews: 3421,
    verified: true,
    shipping: "Ready to Ship",
  },
  {
    id: 4,
    name: "LED Ring Light Professional Photography Studio Lighting",
    image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=300&fit=crop",
    price: "$12.00 - $25.00",
    minOrder: "20 pieces",
    supplier: "Beijing Photo Equipment",
    rating: 4.7,
    reviews: 892,
    verified: false,
    shipping: "7-Day Delivery",
  },
  {
    id: 5,
    name: "Mechanical Keyboard RGB Backlit Gaming 104 Keys",
    image: "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400&h=300&fit=crop",
    price: "$15.99 - $28.00",
    minOrder: "30 pieces",
    supplier: "Hangzhou Gaming Tech",
    rating: 4.5,
    reviews: 1234,
    verified: true,
    shipping: "Ready to Ship",
  },
  {
    id: 6,
    name: "Wireless Charging Pad Fast Charger for iPhone Samsung",
    image: "https://images.unsplash.com/photo-1586816879360-004f5b0c51e3?w=400&h=300&fit=crop",
    price: "$3.50 - $8.00",
    minOrder: "200 pieces",
    supplier: "Shenzhen Charge Co.",
    rating: 4.4,
    reviews: 2156,
    verified: true,
    shipping: "5-Day Delivery",
  },
  {
    id: 7,
    name: "Sports Running Shoes Breathable Mesh Sneakers Men Women",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=300&fit=crop",
    price: "$8.00 - $18.00",
    minOrder: "50 pairs",
    supplier: "Fujian Sports Wear",
    rating: 4.6,
    reviews: 1567,
    verified: true,
    shipping: "Ready to Ship",
  },
  {
    id: 8,
    name: "Stainless Steel Water Bottle Vacuum Insulated Flask",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=300&fit=crop",
    price: "$2.50 - $6.00",
    minOrder: "500 pieces",
    supplier: "Zhejiang Metal Products",
    rating: 4.8,
    reviews: 3892,
    verified: true,
    shipping: "3-Day Delivery",
  },
];

export const FeaturedProducts = () => {
  return (
    <section className="py-12 bg-secondary/50">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-hero p-2 rounded-lg">
              <Flame className="h-6 w-6 text-primary-foreground" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Top Ranking Products</h2>
              <p className="text-muted-foreground mt-1">Best sellers from verified suppliers</p>
            </div>
          </div>
          <Button variant="outline" className="hidden md:flex">
            View All Products
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Mobile View All Button */}
        <div className="mt-8 flex justify-center md:hidden">
          <Button variant="outline">
            View All Products
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
};
````

## SECTION 3: Conventions in use

### 3.1 File names in src/components/ui

`accordion.tsx`, `alert-dialog.tsx`, `alert.tsx`, `aspect-ratio.tsx`, `avatar.tsx`, `badge.tsx`, `breadcrumb.tsx`, `button.tsx`, `calendar.tsx`, `card.tsx`, `carousel.tsx`, `chart.tsx`, `checkbox.tsx`, `collapsible.tsx`, `command.tsx`, `context-menu.tsx`, `dialog.tsx`, `drawer.tsx`, `dropdown-menu.tsx`, `form.tsx`, `hover-card.tsx`, `input-otp.tsx`, `input.tsx`, `label.tsx`, `menubar.tsx`, `navigation-menu.tsx`, `pagination.tsx`, `popover.tsx`, `progress.tsx`, `radio-group.tsx`, `resizable.tsx`, `scroll-area.tsx`, `select.tsx`, `separator.tsx`, `sheet.tsx`, `sidebar.tsx`, `skeleton.tsx`, `slider.tsx`, `sonner.tsx`, `switch.tsx`, `table.tsx`, `tabs.tsx`, `textarea.tsx`, `toast.tsx`, `toaster.tsx`, `toggle-group.tsx`, `toggle.tsx`, `tooltip.tsx`, `use-toast.ts`.

### 3.2 Toast system used by pages

Pages and feature components import `toast` from **Sonner** (`import { toast } from "sonner"`). The shadcn-style `use-toast` implementation is present and wired through the shadcn toaster, but it is not the toast API used by the inspected feature pages.

Examples from `src/components/account/ProductForm.tsx`:

```tsx
toast.success("Product created");
toast.error(extractApiError(err));
```

### 3.3 Complete data/form examples

#### React Query useQuery (from src/components/dashboard/Users.tsx)

```tsx
const { data, isLoading, isError, error } = useQuery<UserSummary[]>({
  queryKey: ["users"],
  queryFn: () => userService.list(),
  retry: false,
});
```

#### useMutation with cache invalidation (from src/pages/account/Products.tsx)

```tsx
const deleteMutation = useMutation({
  mutationFn: (id: number) => productService.remove(id),
  onSuccess: () => {
    toast.success("Product deleted");
    queryClient.invalidateQueries({ queryKey: ["products", companyId] });
    setDeleting(null);
  },
  onError: (err) => toast.error(extractApiError(err)),
});
```

#### React Hook Form + Zod (from src/pages/auth/Login.tsx)

The complete existing login form file is reproduced here as an example; it includes the Zod schema, resolver, `useForm`, submit handler, field errors, and form markup.

#### Complete login form file (src/pages/auth/Login.tsx)

````tsx
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { homeRouteFor } from "@/lib/roles";
import { BrandLogo } from "@/components/layout/BrandLogo";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});
type FormValues = z.infer<typeof schema>;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation() as { state?: { from?: string } };

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { rememberMe: true },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const loggedInUser = await login(values);
      toast.success("Welcome back");

      // If a ProtectedRoute sent us here, honor that target;
      // otherwise send to the user's role-based home.
      const target = location.state?.from ?? homeRouteFor(loggedInUser);
      navigate(target, { replace: true });
    } catch (err) {
      toast.error(extractApiError(err));
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-6">
      <BrandLogo />
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold">Sign in</h1>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" {...register("password")} />
          {errors.password && (
            <p className="text-sm text-destructive">{errors.password.message}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="rememberMe"
            defaultChecked
            onCheckedChange={(v) => setValue("rememberMe", v === true)}
          />
          <Label htmlFor="rememberMe">Remember me</Label>
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in"}
        </Button>

        <div className="text-sm text-center text-muted-foreground">
          <Link to="/forgot-password" className="underline">Forgot password?</Link>
          {" · "}
          <Link to="/signup" className="underline">Create account</Link>
        </div>
      </form>
    </div>
  );
}
````

### 3.4 Query keys, naming, imports, and UI states

- Query keys are arrays. Observed keys include `["users"]`, `["products", companyId]`, `["categories"]`, `["pending-suppliers"]`, and `["invoice", "analytics"]`.
- Mutations invalidate the related key. Product create/update invalidates the `["products"]` prefix so supplier product lists refresh; delete/status changes invalidate `["products", companyId]`.
- React components/pages use PascalCase filenames (`Products.tsx`, `DashboardLayout.tsx`). Service and helper modules use lower camel case (`productService.ts`, `apiClient.ts`, `roles.ts`). Hooks use `use-` names.
- Aliased imports use `@/` for the `src/` tree. Relative imports are also used for nearby modules.
- Loading data is commonly shown with `Skeleton`; authentication bootstrap uses a centered loading view.
- Errors are rendered as inline destructive alert blocks for query pages; forms and mutations generally show Sonner error toasts.
- Empty results are shown as an explicit empty card/message or an empty table row, depending on the page.
- Form validation messages are displayed beside or below the associated field.

### 3.5 Role source and exact strings

Role values arrive from the backend in `AuthUser.roles` (`string[]`). The frontend checks role strings case-insensitively in `src/lib/roles.ts`. Exact role values used by route guards and registrations are:

- `Admin`
- `Buyer`
- `Supplier`

## SECTION 4: Auth contract as the app really behaves

The response shapes below are from the reachable OpenAPI document and are schemas, not captured API payloads.

### 4.1 Redacted login response shape

Field names and types from the OpenAPI `LoginResponse` and `UserDto` schemas:

```json
{
  "token": "string",
  "refreshToken": "string",
  "expiresIn": "integer (int32)",
  "tokenType": "string",
  "user": {
    "id": "integer (int32)",
    "firstName": "string",
    "lastName": "string",
    "email": "string",
    "phoneNumber": "string",
    "isEmailVerified": "boolean",
    "isPhoneNumberVerified": "boolean",
    "isBlocked": "boolean",
    "companyId": "integer (int32) | null",
    "companyName": "string",
    "roles": "string[]"
  }
}
```

**Actual login response sample: NOT FOUND.** This is the documented schema, not a live response.

### 4.2 Redacted GET /api/Auth/me shape

OpenAPI documents `GET /api/Auth/me` as returning `UserDto`:

```json
{
  "id": "integer (int32)",
  "firstName": "string",
  "lastName": "string",
  "email": "string",
  "phoneNumber": "string",
  "isEmailVerified": "boolean",
  "isPhoneNumberVerified": "boolean",
  "isBlocked": "boolean",
  "companyId": "integer (int32) | null",
  "companyName": "string",
  "roles": "string[]"
}
```

**Actual `/api/Auth/me` response sample: NOT FOUND.** This is the documented schema, not a live response.

### 4.3 Access-token claims

**NOT FOUND.** The client stores and sends the token but does not decode it or read JWT claims. The OpenAPI document defines no security scheme or claim mapping, and no backend token-generation code exists in the checked-out server project. Therefore claim names for user ID and roles cannot be established. `user.id` and `user.roles` are fields on the `/me` response schema; they are not evidence of JWT claim names.

### 4.4 401 handling and token storage

- `src/api/apiClient.ts` attaches the access token as a Bearer authorization header.
- Login stores token `amrach.token` in `localStorage` when remember-me is selected, otherwise in `sessionStorage`.
- If supplied, refresh token `amrach.refresh` is stored in the same storage selected for the access token.
- Logout removes both token keys from both storage locations.
- A 401 from a non-login/non-logout request dispatches `auth:verify`.
- `AuthContext` responds by calling `/api/Auth/me`. It keeps the session if that succeeds; otherwise it clears tokens and user state.
- The current source stores refresh tokens but contains no refresh-token exchange flow.

## SECTION 5: Backend contract from OpenAPI or controllers

The client-configured backend exposes OpenAPI 3.0 at `https://amrachapi2026.runasp.net/swagger/v1/swagger.json`. The complete 527,034-byte document was retrieved and saved beside this report as [`swagger.json`](./swagger.json).

The checked-out ASP.NET project is a separate template project: its only local controller is `WeatherForecastController`, and its launch-profile Swagger endpoints at `http://localhost:5006/swagger/v1/swagger.json` and `https://localhost:7096/swagger/v1/swagger.json` timed out. The operation details below are therefore generated from the reachable remote OpenAPI document, not inferred from the local template.

OpenAPI declares no global or operation-level `security` requirement and no `securitySchemes`. Consequently authorization attributes/required roles cannot be confirmed from this spec; each operation is marked as security **not specified in OpenAPI**. This does not prove that the deployed API permits anonymous access.

For each operation, the generated contract includes the method and path, documented parameters (including query/path paging or filter values), request body DTO properties and schema constraints, response status codes and DTO properties, and documented error shapes. Missing schema details are explicitly marked as not documented.

OpenAPI version: `3.0.0`. Server: `https://amrachapi2026.runasp.net`. The document contains **259 paths and 291 operations**.

### Auth (9 operations)

#### `POST /api/Auth/login`

- Summary: Auth - Login

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `LoginRequest`

  Fields:

    - `email`: `string (email)`; required; validation: format=email, minLength=1

    - `password`: `string`; required; validation: minLength=1

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `LoginResponse`

    Fields:

      - `token`: `string`; not marked required; validation: none documented

      - `refreshToken`: `string`; not marked required; validation: none documented

      - `expiresIn`: `integer (int32)`; not marked required; validation: format=int32

      - `tokenType`: `string`; not marked required; validation: none documented

      - `user`: `UserDto`; not marked required; validation: none documented

        - `user.id`: `integer (int32)`; not marked required; validation: format=int32

        - `user.firstName`: `string`; not marked required; validation: none documented

        - `user.lastName`: `string`; not marked required; validation: none documented

        - `user.phoneNumber`: `string`; not marked required; validation: none documented

        - `user.email`: `string`; not marked required; validation: none documented

        - `user.isEmailVerified`: `boolean`; not marked required; validation: none documented

        - `user.isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

        - `user.isBlocked`: `boolean`; not marked required; validation: none documented

        - `user.companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `user.companyName`: `string`; not marked required; validation: none documented

        - `user.roles`: `array<string>`; not marked required; validation: none documented

  - `401` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 401: ProblemDetails; 400: ProblemDetails.

#### `POST /api/Auth/register`

- Summary: Auth - Register

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `RegisterRequest`

  Fields:

    - `firstName`: `string`; not marked required; validation: nullable=true

    - `lastName`: `string`; not marked required; validation: nullable=true

    - `phoneNumber`: `string`; not marked required; validation: nullable=true

    - `email`: `string (email)`; required; validation: format=email, minLength=1

    - `password`: `string`; required; validation: minLength=6, maxLength=100

    - `confirmPassword`: `string`; required; validation: minLength=1

    - `companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `role`: `string`; required; validation: minLength=1

    - `tin`: `string`; not marked required; validation: nullable=true

    - `licenseNo`: `string`; not marked required; validation: nullable=true

    - `businessNameEnglish`: `string`; not marked required; validation: nullable=true

    - `sector`: `string`; not marked required; validation: nullable=true

    - `address`: `string`; not marked required; validation: nullable=true

    - `registeredDate`: `string`; not marked required; validation: nullable=true

    - `managerName`: `string`; not marked required; validation: nullable=true

    - `managerNameAmharic`: `string`; not marked required; validation: nullable=true

    - `phoneFromLicense`: `string`; not marked required; validation: nullable=true

    - `capital`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `RegisterResponse`

    Fields:

      - `message`: `string`; not marked required; validation: none documented

      - `user`: `UserDto`; not marked required; validation: none documented

        - `user.id`: `integer (int32)`; not marked required; validation: format=int32

        - `user.firstName`: `string`; not marked required; validation: none documented

        - `user.lastName`: `string`; not marked required; validation: none documented

        - `user.phoneNumber`: `string`; not marked required; validation: none documented

        - `user.email`: `string`; not marked required; validation: none documented

        - `user.isEmailVerified`: `boolean`; not marked required; validation: none documented

        - `user.isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

        - `user.isBlocked`: `boolean`; not marked required; validation: none documented

        - `user.companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `user.companyName`: `string`; not marked required; validation: none documented

        - `user.roles`: `array<string>`; not marked required; validation: none documented

      - `token`: `string`; not marked required; validation: none documented

      - `refreshToken`: `string`; not marked required; validation: none documented

      - `expiresIn`: `integer (int32)`; not marked required; validation: format=int32

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Auth/refresh-token`

- Summary: Auth - RefreshToken

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `TokenRefreshRequest`

  Fields:

    - `refreshToken`: `string`; required; validation: minLength=1

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `TokenRefreshResponse`

    Fields:

      - `token`: `string`; not marked required; validation: none documented

      - `refreshToken`: `string`; not marked required; validation: none documented

      - `expiresIn`: `integer (int32)`; not marked required; validation: format=int32

  - `401` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 401: ProblemDetails.

#### `POST /api/Auth/logout`

- Summary: Auth - Logout

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `LogoutRequest`

  Fields:

    - `refreshToken`: `string`; not marked required; validation: none documented

- Responses:

  - `200` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `POST /api/Auth/change-password`

- Summary: Auth - ChangePassword

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ChangePasswordRequest`

  Fields:

    - `currentPassword`: `string`; required; validation: minLength=1

    - `newPassword`: `string`; required; validation: minLength=6, maxLength=100

    - `confirmPassword`: `string`; required; validation: minLength=1

- Responses:

  - `200` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Auth/forgot-password`

- Summary: Auth - ForgotPassword

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ForgotPasswordRequest`

  Fields:

    - `email`: `string (email)`; required; validation: format=email, minLength=1

- Responses:

  - `200` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `POST /api/Auth/reset-password`

- Summary: Auth - ResetPassword

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ResetPasswordRequest`

  Fields:

    - `token`: `string`; required; validation: minLength=1

    - `email`: `string (email)`; required; validation: format=email, minLength=1

    - `newPassword`: `string`; required; validation: minLength=6, maxLength=100

    - `confirmPassword`: `string`; required; validation: minLength=1

- Responses:

  - `200` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Auth/verify-email`

- Summary: Auth - VerifyEmail

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query token`: `string`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Auth/me`

- Summary: Auth - GetCurrentUser

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `UserDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `firstName`: `string`; not marked required; validation: none documented

      - `lastName`: `string`; not marked required; validation: none documented

      - `phoneNumber`: `string`; not marked required; validation: none documented

      - `email`: `string`; not marked required; validation: none documented

      - `isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `isBlocked`: `boolean`; not marked required; validation: none documented

      - `companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `companyName`: `string`; not marked required; validation: none documented

      - `roles`: `array<string>`; not marked required; validation: none documented

  - `401` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 401: ProblemDetails.

### Product (22 operations)

#### `GET /api/Product`

- Summary: Product - GetAllProducts

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<ProductDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: none documented

      - `[]specifications`: `string`; not marked required; validation: nullable=true

      - `[]unitOfMeasure`: `string`; not marked required; validation: none documented

      - `[]minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

      - `[]isActive`: `boolean`; not marked required; validation: none documented

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]categoryId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]categoryName`: `string`; not marked required; validation: none documented

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]supplierName`: `string`; not marked required; validation: none documented

      - `[]supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]variants`: `array<ProductVariantDto>`; not marked required; validation: none documented

        - `[]variants.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]variants.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]variants.productName`: `string`; not marked required; validation: none documented

        - `[]variants.variantName`: `string`; not marked required; validation: none documented

        - `[]variants.specificationsJson`: `string`; not marked required; validation: nullable=true

        - `[]variants.price`: `number (decimal)`; not marked required; validation: format=decimal

        - `[]variants.discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `[]variants.currency`: `string`; not marked required; validation: none documented

        - `[]variants.stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.isInStock`: `boolean`; not marked required; validation: none documented

      - `[]images`: `array<ProductImageDto>`; not marked required; validation: none documented

        - `[]images.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]images.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]images.imageUrl`: `string`; not marked required; validation: none documented

        - `[]images.isPrimary`: `boolean`; not marked required; validation: none documented

      - `[]minPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `[]maxPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `[]totalStock`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

- Error response shape: no error response is documented for this operation.

#### `POST /api/Product`

- Summary: Product - CreateProduct

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateProductDto`

  Fields:

    - `name`: `string`; not marked required; validation: none documented

    - `description`: `string`; not marked required; validation: none documented

    - `specifications`: `string`; not marked required; validation: nullable=true

    - `unitOfMeasure`: `string`; not marked required; validation: none documented

    - `minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

    - `leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

    - `categoryId`: `integer (int32)`; not marked required; validation: format=int32

    - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

    - `variants`: `array<CreateProductVariantDto>`; not marked required; validation: none documented

      - `variants.variantName`: `string`; not marked required; validation: none documented

      - `variants.specificationsJson`: `string`; not marked required; validation: nullable=true

      - `variants.price`: `number (decimal)`; not marked required; validation: format=decimal

      - `variants.discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `variants.currency`: `string`; not marked required; validation: none documented

      - `variants.initialQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `images`: `array<CreateProductImageDto>`; not marked required; validation: none documented

      - `images.imageUrl`: `string`; not marked required; validation: none documented

      - `images.isPrimary`: `boolean`; not marked required; validation: none documented

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `ProductDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: none documented

      - `specifications`: `string`; not marked required; validation: nullable=true

      - `unitOfMeasure`: `string`; not marked required; validation: none documented

      - `minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

      - `isActive`: `boolean`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `categoryId`: `integer (int32)`; not marked required; validation: format=int32

      - `categoryName`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `variants`: `array<ProductVariantDto>`; not marked required; validation: none documented

        - `variants.id`: `integer (int32)`; not marked required; validation: format=int32

        - `variants.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `variants.productName`: `string`; not marked required; validation: none documented

        - `variants.variantName`: `string`; not marked required; validation: none documented

        - `variants.specificationsJson`: `string`; not marked required; validation: nullable=true

        - `variants.price`: `number (decimal)`; not marked required; validation: format=decimal

        - `variants.discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `variants.currency`: `string`; not marked required; validation: none documented

        - `variants.stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.isInStock`: `boolean`; not marked required; validation: none documented

      - `images`: `array<ProductImageDto>`; not marked required; validation: none documented

        - `images.id`: `integer (int32)`; not marked required; validation: format=int32

        - `images.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `images.imageUrl`: `string`; not marked required; validation: none documented

        - `images.isPrimary`: `boolean`; not marked required; validation: none documented

      - `minPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `maxPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `totalStock`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Product/{id}`

- Summary: Product - GetProductById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ProductDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: none documented

      - `specifications`: `string`; not marked required; validation: nullable=true

      - `unitOfMeasure`: `string`; not marked required; validation: none documented

      - `minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

      - `isActive`: `boolean`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `categoryId`: `integer (int32)`; not marked required; validation: format=int32

      - `categoryName`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `variants`: `array<ProductVariantDto>`; not marked required; validation: none documented

        - `variants.id`: `integer (int32)`; not marked required; validation: format=int32

        - `variants.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `variants.productName`: `string`; not marked required; validation: none documented

        - `variants.variantName`: `string`; not marked required; validation: none documented

        - `variants.specificationsJson`: `string`; not marked required; validation: nullable=true

        - `variants.price`: `number (decimal)`; not marked required; validation: format=decimal

        - `variants.discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `variants.currency`: `string`; not marked required; validation: none documented

        - `variants.stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.isInStock`: `boolean`; not marked required; validation: none documented

      - `images`: `array<ProductImageDto>`; not marked required; validation: none documented

        - `images.id`: `integer (int32)`; not marked required; validation: format=int32

        - `images.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `images.imageUrl`: `string`; not marked required; validation: none documented

        - `images.isPrimary`: `boolean`; not marked required; validation: none documented

      - `minPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `maxPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `totalStock`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/Product/{id}`

- Summary: Product - UpdateProduct

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateProductDto`

  Fields:

    - `name`: `string`; not marked required; validation: none documented

    - `description`: `string`; not marked required; validation: none documented

    - `specifications`: `string`; not marked required; validation: nullable=true

    - `unitOfMeasure`: `string`; not marked required; validation: none documented

    - `minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

    - `leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

    - `categoryId`: `integer (int32)`; not marked required; validation: format=int32

    - `isActive`: `boolean`; not marked required; validation: none documented

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ProductDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: none documented

      - `specifications`: `string`; not marked required; validation: nullable=true

      - `unitOfMeasure`: `string`; not marked required; validation: none documented

      - `minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

      - `isActive`: `boolean`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `categoryId`: `integer (int32)`; not marked required; validation: format=int32

      - `categoryName`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `variants`: `array<ProductVariantDto>`; not marked required; validation: none documented

        - `variants.id`: `integer (int32)`; not marked required; validation: format=int32

        - `variants.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `variants.productName`: `string`; not marked required; validation: none documented

        - `variants.variantName`: `string`; not marked required; validation: none documented

        - `variants.specificationsJson`: `string`; not marked required; validation: nullable=true

        - `variants.price`: `number (decimal)`; not marked required; validation: format=decimal

        - `variants.discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `variants.currency`: `string`; not marked required; validation: none documented

        - `variants.stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.isInStock`: `boolean`; not marked required; validation: none documented

      - `images`: `array<ProductImageDto>`; not marked required; validation: none documented

        - `images.id`: `integer (int32)`; not marked required; validation: format=int32

        - `images.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `images.imageUrl`: `string`; not marked required; validation: none documented

        - `images.isPrimary`: `boolean`; not marked required; validation: none documented

      - `minPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `maxPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `totalStock`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/Product/{id}`

- Summary: Product - DeleteProduct

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/Product/supplier/{supplierId}`

- Summary: Product - GetProductsBySupplier

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path supplierId`: `integer (int32)`; required; constraints: format=int32

  - `query includeInactive`: `boolean`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<ProductDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: none documented

      - `[]specifications`: `string`; not marked required; validation: nullable=true

      - `[]unitOfMeasure`: `string`; not marked required; validation: none documented

      - `[]minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

      - `[]isActive`: `boolean`; not marked required; validation: none documented

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]categoryId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]categoryName`: `string`; not marked required; validation: none documented

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]supplierName`: `string`; not marked required; validation: none documented

      - `[]supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]variants`: `array<ProductVariantDto>`; not marked required; validation: none documented

        - `[]variants.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]variants.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]variants.productName`: `string`; not marked required; validation: none documented

        - `[]variants.variantName`: `string`; not marked required; validation: none documented

        - `[]variants.specificationsJson`: `string`; not marked required; validation: nullable=true

        - `[]variants.price`: `number (decimal)`; not marked required; validation: format=decimal

        - `[]variants.discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `[]variants.currency`: `string`; not marked required; validation: none documented

        - `[]variants.stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.isInStock`: `boolean`; not marked required; validation: none documented

      - `[]images`: `array<ProductImageDto>`; not marked required; validation: none documented

        - `[]images.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]images.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]images.imageUrl`: `string`; not marked required; validation: none documented

        - `[]images.isPrimary`: `boolean`; not marked required; validation: none documented

      - `[]minPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `[]maxPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `[]totalStock`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/Product/category/{categoryId}`

- Summary: Product - GetProductsByCategory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path categoryId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<ProductDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: none documented

      - `[]specifications`: `string`; not marked required; validation: nullable=true

      - `[]unitOfMeasure`: `string`; not marked required; validation: none documented

      - `[]minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

      - `[]isActive`: `boolean`; not marked required; validation: none documented

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]categoryId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]categoryName`: `string`; not marked required; validation: none documented

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]supplierName`: `string`; not marked required; validation: none documented

      - `[]supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]variants`: `array<ProductVariantDto>`; not marked required; validation: none documented

        - `[]variants.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]variants.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]variants.productName`: `string`; not marked required; validation: none documented

        - `[]variants.variantName`: `string`; not marked required; validation: none documented

        - `[]variants.specificationsJson`: `string`; not marked required; validation: nullable=true

        - `[]variants.price`: `number (decimal)`; not marked required; validation: format=decimal

        - `[]variants.discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `[]variants.currency`: `string`; not marked required; validation: none documented

        - `[]variants.stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.isInStock`: `boolean`; not marked required; validation: none documented

      - `[]images`: `array<ProductImageDto>`; not marked required; validation: none documented

        - `[]images.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]images.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]images.imageUrl`: `string`; not marked required; validation: none documented

        - `[]images.isPrimary`: `boolean`; not marked required; validation: none documented

      - `[]minPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `[]maxPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `[]totalStock`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

- Error response shape: no error response is documented for this operation.

#### `PATCH /api/Product/{id}/toggle-status`

- Summary: Product - ToggleProductStatus

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `boolean`

  Fields: none / not described.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/Product/{productId}/validate-ownership/{supplierId}`

- Summary: Product - ValidateProductOwnership

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productId`: `integer (int32)`; required; constraints: format=int32

  - `path supplierId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Product/variant/{variantId}`

- Summary: Product - GetProductVariantById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path variantId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ProductVariantDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `specificationsJson`: `string`; not marked required; validation: nullable=true

      - `price`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `currency`: `string`; not marked required; validation: none documented

      - `stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isInStock`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/Product/variant/{variantId}`

- Summary: Product - UpdateProductVariant

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path variantId`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateProductVariantDto`

  Fields:

    - `variantName`: `string`; not marked required; validation: none documented

    - `specificationsJson`: `string`; not marked required; validation: nullable=true

    - `price`: `number (decimal)`; not marked required; validation: format=decimal

    - `discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

    - `currency`: `string`; not marked required; validation: none documented

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ProductVariantDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `specificationsJson`: `string`; not marked required; validation: nullable=true

      - `price`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `currency`: `string`; not marked required; validation: none documented

      - `stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isInStock`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/Product/variant/{variantId}`

- Summary: Product - DeleteProductVariant

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path variantId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Product/{productId}/variants`

- Summary: Product - AddProductVariant

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productId`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateProductVariantDto`

  Fields:

    - `variantName`: `string`; not marked required; validation: none documented

    - `specificationsJson`: `string`; not marked required; validation: nullable=true

    - `price`: `number (decimal)`; not marked required; validation: format=decimal

    - `discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

    - `currency`: `string`; not marked required; validation: none documented

    - `initialQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `ProductVariantDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `specificationsJson`: `string`; not marked required; validation: nullable=true

      - `price`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `currency`: `string`; not marked required; validation: none documented

      - `stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isInStock`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Product/variant/{variantId}/images`

- Summary: Product - AddVariantImage

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path variantId`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateProductVariantImageDto`

  Fields:

    - `imageUrl`: `string`; not marked required; validation: none documented

    - `isPrimary`: `boolean`; not marked required; validation: none documented

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `ProductVariantImageDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `imageUrl`: `string`; not marked required; validation: none documented

      - `isPrimary`: `boolean`; not marked required; validation: none documented

      - `sortOrder`: `integer (int32)`; not marked required; validation: format=int32

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Product/variant/{variantId}/images`

- Summary: Product - GetVariantImages

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path variantId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<ProductVariantImageDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]imageUrl`: `string`; not marked required; validation: none documented

      - `[]isPrimary`: `boolean`; not marked required; validation: none documented

      - `[]sortOrder`: `integer (int32)`; not marked required; validation: format=int32

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PATCH /api/Product/variant/{variantId}/images/{imageId}/set-primary`

- Summary: Product - SetPrimaryVariantImage

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path variantId`: `integer (int32)`; required; constraints: format=int32

  - `path imageId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/Product/variant/{variantId}/images/{imageId}`

- Summary: Product - DeleteVariantImage

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path variantId`: `integer (int32)`; required; constraints: format=int32

  - `path imageId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `PUT /api/Product/variant/{variantId}/images/reorder`

- Summary: Product - ReorderVariantImages

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path variantId`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ReorderProductVariantImagesDto`

  Fields:

    - `imageIds`: `array<integer (int32)>`; not marked required; validation: none documented

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Product/{productId}/images`

- Summary: Product - AddProductImage

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productId`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateProductImageDto`

  Fields:

    - `imageUrl`: `string`; not marked required; validation: none documented

    - `isPrimary`: `boolean`; not marked required; validation: none documented

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `ProductImageDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productId`: `integer (int32)`; not marked required; validation: format=int32

      - `imageUrl`: `string`; not marked required; validation: none documented

      - `isPrimary`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `PATCH /api/Product/{productId}/images/{imageId}/set-primary`

- Summary: Product - SetPrimaryImage

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productId`: `integer (int32)`; required; constraints: format=int32

  - `path imageId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `DELETE /api/Product/images/{imageId}`

- Summary: Product - DeleteProductImage

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path imageId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Product/search`

- Summary: Product - SearchProducts

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ProductSearchQuery`

  Fields:

    - `keyword`: `string`; not marked required; validation: nullable=true

    - `categoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `minPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

    - `maxPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

    - `city`: `string`; not marked required; validation: nullable=true

    - `onlyInStock`: `boolean`; not marked required; validation: none documented

    - `page`: `integer (int32)`; not marked required; validation: format=int32

    - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ProductSearchResultDto`

    Fields:

      - `items`: `array<ProductDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.name`: `string`; not marked required; validation: none documented

        - `items.description`: `string`; not marked required; validation: none documented

        - `items.specifications`: `string`; not marked required; validation: nullable=true

        - `items.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `items.minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

        - `items.isActive`: `boolean`; not marked required; validation: none documented

        - `items.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.categoryId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.categoryName`: `string`; not marked required; validation: none documented

        - `items.supplierId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.supplierName`: `string`; not marked required; validation: none documented

        - `items.supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.variants`: `array<ProductVariantDto>`; not marked required; validation: none documented

          - `items.variants.id`: `integer (int32)`; not marked required; validation: format=int32

          - `items.variants.productId`: `integer (int32)`; not marked required; validation: format=int32

          - `items.variants.productName`: `string`; not marked required; validation: none documented

          - `items.variants.variantName`: `string`; not marked required; validation: none documented

          - `items.variants.specificationsJson`: `string`; not marked required; validation: nullable=true

          - `items.variants.price`: `number (decimal)`; not marked required; validation: format=decimal

          - `items.variants.discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

          - `items.variants.currency`: `string`; not marked required; validation: none documented

          - `items.variants.stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

          - `items.variants.reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

          - `items.variants.availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

          - `items.variants.isInStock`: `boolean`; not marked required; validation: none documented

        - `items.images`: `array<ProductImageDto>`; not marked required; validation: none documented

          - `items.images.id`: `integer (int32)`; not marked required; validation: format=int32

          - `items.images.productId`: `integer (int32)`; not marked required; validation: format=int32

          - `items.images.imageUrl`: `string`; not marked required; validation: none documented

          - `items.images.isPrimary`: `boolean`; not marked required; validation: none documented

        - `items.minPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `items.maxPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `items.totalStock`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

      - `categoryFacets`: `object`; not marked required; validation: none documented

      - `supplierFacets`: `object`; not marked required; validation: none documented

      - `priceRange`: `PriceRangeDto`; not marked required; validation: none documented

        - `priceRange.min`: `number (decimal)`; not marked required; validation: format=decimal

        - `priceRange.max`: `number (decimal)`; not marked required; validation: format=decimal

- Error response shape: no error response is documented for this operation.

### Category (11 operations)

#### `GET /api/Category`

- Summary: Category - GetAllCategories

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<CategoryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: nullable=true

      - `[]icon`: `string`; not marked required; validation: nullable=true

      - `[]parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]parentCategoryName`: `string`; not marked required; validation: nullable=true

      - `[]attributesJson`: `string`; not marked required; validation: nullable=true

      - `[]subCategories`: `array<CategoryDto>`; not marked required; validation: nullable=true

        - Nested reference: `CategoryDto` (already expanded)

      - `[]productCount`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `POST /api/Category`

- Summary: Category - CreateCategory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateCategoryDto`

  Fields:

    - `name`: `string`; not marked required; validation: none documented

    - `description`: `string`; not marked required; validation: nullable=true

    - `icon`: `string`; not marked required; validation: nullable=true

    - `parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `attributesJson`: `string`; not marked required; validation: nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `CategoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: nullable=true

      - `icon`: `string`; not marked required; validation: nullable=true

      - `parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `parentCategoryName`: `string`; not marked required; validation: nullable=true

      - `attributesJson`: `string`; not marked required; validation: nullable=true

      - `subCategories`: `array<CategoryDto>`; not marked required; validation: nullable=true

        - Nested reference: `CategoryDto` (already expanded)

      - `productCount`: `integer (int32)`; not marked required; validation: format=int32

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Category/{id}`

- Summary: Category - GetCategoryById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CategoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: nullable=true

      - `icon`: `string`; not marked required; validation: nullable=true

      - `parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `parentCategoryName`: `string`; not marked required; validation: nullable=true

      - `attributesJson`: `string`; not marked required; validation: nullable=true

      - `subCategories`: `array<CategoryDto>`; not marked required; validation: nullable=true

        - Nested reference: `CategoryDto` (already expanded)

      - `productCount`: `integer (int32)`; not marked required; validation: format=int32

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/Category/{id}`

- Summary: Category - UpdateCategory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateCategoryDto`

  Fields:

    - `name`: `string`; not marked required; validation: none documented

    - `description`: `string`; not marked required; validation: nullable=true

    - `icon`: `string`; not marked required; validation: nullable=true

    - `parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `attributesJson`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CategoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: nullable=true

      - `icon`: `string`; not marked required; validation: nullable=true

      - `parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `parentCategoryName`: `string`; not marked required; validation: nullable=true

      - `attributesJson`: `string`; not marked required; validation: nullable=true

      - `subCategories`: `array<CategoryDto>`; not marked required; validation: nullable=true

        - Nested reference: `CategoryDto` (already expanded)

      - `productCount`: `integer (int32)`; not marked required; validation: format=int32

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/Category/{id}`

- Summary: Category - DeleteCategory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/Category/{id}/with-subcategories`

- Summary: Category - GetCategoryWithSubCategories

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CategoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: nullable=true

      - `icon`: `string`; not marked required; validation: nullable=true

      - `parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `parentCategoryName`: `string`; not marked required; validation: nullable=true

      - `attributesJson`: `string`; not marked required; validation: nullable=true

      - `subCategories`: `array<CategoryDto>`; not marked required; validation: nullable=true

        - Nested reference: `CategoryDto` (already expanded)

      - `productCount`: `integer (int32)`; not marked required; validation: format=int32

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Category/root`

- Summary: Category - GetRootCategories

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<CategoryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: nullable=true

      - `[]icon`: `string`; not marked required; validation: nullable=true

      - `[]parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]parentCategoryName`: `string`; not marked required; validation: nullable=true

      - `[]attributesJson`: `string`; not marked required; validation: nullable=true

      - `[]subCategories`: `array<CategoryDto>`; not marked required; validation: nullable=true

        - Nested reference: `CategoryDto` (already expanded)

      - `[]productCount`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/Category/tree`

- Summary: Category - GetCategoryTree

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CategoryTreeDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `icon`: `string`; not marked required; validation: nullable=true

      - `children`: `array<CategoryTreeDto>`; not marked required; validation: none documented

        - Nested reference: `CategoryTreeDto` (already expanded)

- Error response shape: no error response is documented for this operation.

#### `GET /api/Category/search`

- Summary: Category - SearchCategories

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query term`: `string`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<CategoryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: nullable=true

      - `[]icon`: `string`; not marked required; validation: nullable=true

      - `[]parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]parentCategoryName`: `string`; not marked required; validation: nullable=true

      - `[]attributesJson`: `string`; not marked required; validation: nullable=true

      - `[]subCategories`: `array<CategoryDto>`; not marked required; validation: nullable=true

        - Nested reference: `CategoryDto` (already expanded)

      - `[]productCount`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/Category/{id}/has-products`

- Summary: Category - HasProducts

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Category/{id}/in-use`

- Summary: Category - IsCategoryInUse

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

### Supplier (0 operations)

**NOT FOUND in the OpenAPI document.** No operation is tagged for this controller.

### Cart (16 operations)

#### `GET /api/Cart/{cartId}`

- Summary: Cart - GetCartById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path cartId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `DELETE /api/Cart/{cartId}`

- Summary: Cart - DeleteCart

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path cartId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Cart/user/{userId}`

- Summary: Cart - GetCartByUserId

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/Cart/user/{userId}`

- Summary: Cart - CreateCart

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `GET /api/Cart/user/{userId}/summary`

- Summary: Cart - GetCartSummary

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartSummaryDto`

    Fields:

      - `cartId`: `integer (int32)`; not marked required; validation: format=int32

      - `itemCount`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `hasItems`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/Cart/add`

- Summary: Cart - AddToCart

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `AddToCartDto`

  Fields:

    - `userId`: `integer (int32)`; not marked required; validation: format=int32

    - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

    - `quantity`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `PUT /api/Cart/item`

- Summary: Cart - UpdateCartItem

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateCartItemDto`

  Fields:

    - `cartItemId`: `integer (int32)`; not marked required; validation: format=int32

    - `quantity`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/Cart/item/{cartItemId}`

- Summary: Cart - RemoveFromCart

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path cartItemId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/Cart/{cartId}/clear`

- Summary: Cart - ClearCart

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path cartId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/Cart/{cartId}/validate`

- Summary: Cart - ValidateCart

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path cartId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/Cart/{cartId}/coupon/{couponCode}`

- Summary: Cart - ApplyCoupon

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path cartId`: `integer (int32)`; required; constraints: format=int32

  - `path couponCode`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `DELETE /api/Cart/{cartId}/coupon`

- Summary: Cart - RemoveCoupon

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path cartId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/Cart/item/{cartItemId}/save-for-later`

- Summary: Cart - SaveForLater

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path cartItemId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/Cart/item/{savedItemId}/move-to-cart`

- Summary: Cart - MoveToCart

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path savedItemId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Cart/{cartId}/prepare-checkout`

- Summary: Cart - PrepareCheckout

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path cartId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CheckoutDto`

    Fields:

      - `cartId`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `shippingAddressId`: `integer (int32)`; not marked required; validation: format=int32

      - `billingAddressId`: `integer (int32)`; not marked required; validation: format=int32

      - `paymentMethod`: `string`; not marked required; validation: nullable=true

      - `shippingMethod`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `couponCode`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Cart/{cartId}/convert-to-rfq`

- Summary: Cart - ConvertToRFQ

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path cartId`: `integer (int32)`; required; constraints: format=int32

  - `query buyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CartDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `items`: `array<CartItemDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.cartId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.maxAvailableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

      - `totalItems`: `integer (int32)`; not marked required; validation: format=int32

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `total`: `number (decimal)`; not marked required; validation: format=decimal

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

### RFQ (18 operations)

#### `GET /api/RFQ/{id}`

- Summary: RFQ - GetRFQById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `RFQDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `title`: `string`; not marked required; validation: nullable=true

      - `description`: `string`; not marked required; validation: nullable=true

      - `status`: `RFQStatus`; not marked required; validation: none documented

      - `neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `expiryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<RFQLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.specifications`: `string`; not marked required; validation: nullable=true

        - `lineItems.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.minQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.maxQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.avgQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `acceptedQuoteId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `acceptedQuoteNumber`: `string`; not marked required; validation: nullable=true

      - `awardedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `awardedToSupplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `awardedToSupplierName`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/RFQ/{id}`

- Summary: RFQ - UpdateRFQ

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateRFQDto`

  Fields:

    - `title`: `string`; not marked required; validation: nullable=true

    - `description`: `string`; not marked required; validation: nullable=true

    - `neededByDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `status`: `RFQStatus`; not marked required; validation: nullable=true

    - `lineItems`: `array<UpdateRFQLineItemDto>`; not marked required; validation: nullable=true

      - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

      - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `lineItems.specifications`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `RFQDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `title`: `string`; not marked required; validation: nullable=true

      - `description`: `string`; not marked required; validation: nullable=true

      - `status`: `RFQStatus`; not marked required; validation: none documented

      - `neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `expiryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<RFQLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.specifications`: `string`; not marked required; validation: nullable=true

        - `lineItems.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.minQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.maxQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.avgQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `acceptedQuoteId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `acceptedQuoteNumber`: `string`; not marked required; validation: nullable=true

      - `awardedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `awardedToSupplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `awardedToSupplierName`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/RFQ/{id}`

- Summary: RFQ - DeleteRFQ

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/RFQ/number/{rfqNumber}`

- Summary: RFQ - GetRFQByNumber

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path rfqNumber`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `RFQDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `title`: `string`; not marked required; validation: nullable=true

      - `description`: `string`; not marked required; validation: nullable=true

      - `status`: `RFQStatus`; not marked required; validation: none documented

      - `neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `expiryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<RFQLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.specifications`: `string`; not marked required; validation: nullable=true

        - `lineItems.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.minQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.maxQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.avgQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `acceptedQuoteId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `acceptedQuoteNumber`: `string`; not marked required; validation: nullable=true

      - `awardedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `awardedToSupplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `awardedToSupplierName`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/RFQ/buyer/{buyerId}`

- Summary: RFQ - GetRFQsByBuyer

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path buyerId`: `integer (int32)`; required; constraints: format=int32

  - `query BuyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query SupplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query Statuses`: `array<RFQStatus>`; optional/not marked required; constraints: nullable=true

  - `query FromDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query ToDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query OnlyPublic`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query OnlyTargeted`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query SortBy`: `string`; optional/not marked required; constraints: nullable=true

  - `query SortDescending`: `boolean`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<RFQDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]rfqNumber`: `string`; not marked required; validation: none documented

      - `[]title`: `string`; not marked required; validation: nullable=true

      - `[]description`: `string`; not marked required; validation: nullable=true

      - `[]status`: `RFQStatus`; not marked required; validation: none documented

      - `[]neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]expiryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]buyerName`: `string`; not marked required; validation: none documented

      - `[]buyerCompany`: `string`; not marked required; validation: none documented

      - `[]lineItems`: `array<RFQLineItemDto>`; not marked required; validation: none documented

        - `[]lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.productName`: `string`; not marked required; validation: none documented

        - `[]lineItems.variantName`: `string`; not marked required; validation: none documented

        - `[]lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `[]lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `[]lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `[]lineItems.specifications`: `string`; not marked required; validation: nullable=true

        - `[]lineItems.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.minQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `[]lineItems.maxQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `[]lineItems.avgQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `[]quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]acceptedQuoteId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]acceptedQuoteNumber`: `string`; not marked required; validation: nullable=true

      - `[]awardedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]awardedToSupplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]awardedToSupplierName`: `string`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/RFQ/supplier/{supplierId}`

- Summary: RFQ - GetRFQsForSupplier

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path supplierId`: `integer (int32)`; required; constraints: format=int32

  - `query BuyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query SupplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query Statuses`: `array<RFQStatus>`; optional/not marked required; constraints: nullable=true

  - `query FromDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query ToDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query OnlyPublic`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query OnlyTargeted`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query SortBy`: `string`; optional/not marked required; constraints: nullable=true

  - `query SortDescending`: `boolean`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<RFQDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]rfqNumber`: `string`; not marked required; validation: none documented

      - `[]title`: `string`; not marked required; validation: nullable=true

      - `[]description`: `string`; not marked required; validation: nullable=true

      - `[]status`: `RFQStatus`; not marked required; validation: none documented

      - `[]neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]expiryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]buyerName`: `string`; not marked required; validation: none documented

      - `[]buyerCompany`: `string`; not marked required; validation: none documented

      - `[]lineItems`: `array<RFQLineItemDto>`; not marked required; validation: none documented

        - `[]lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.productName`: `string`; not marked required; validation: none documented

        - `[]lineItems.variantName`: `string`; not marked required; validation: none documented

        - `[]lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `[]lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `[]lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `[]lineItems.specifications`: `string`; not marked required; validation: nullable=true

        - `[]lineItems.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.minQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `[]lineItems.maxQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `[]lineItems.avgQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `[]quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]acceptedQuoteId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]acceptedQuoteNumber`: `string`; not marked required; validation: nullable=true

      - `[]awardedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]awardedToSupplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]awardedToSupplierName`: `string`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/RFQ/open`

- Summary: RFQ - GetOpenRFQs

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<RFQSummaryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]rfqNumber`: `string`; not marked required; validation: none documented

      - `[]title`: `string`; not marked required; validation: nullable=true

      - `[]status`: `RFQStatus`; not marked required; validation: none documented

      - `[]neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]lineItemCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]buyerName`: `string`; not marked required; validation: none documented

      - `[]hasQuotes`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/RFQ`

- Summary: RFQ - CreateRFQ

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateRFQDto`

  Fields:

    - `title`: `string`; not marked required; validation: nullable=true

    - `description`: `string`; not marked required; validation: nullable=true

    - `neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

    - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

    - `targetSupplierIds`: `array<integer (int32)>`; not marked required; validation: nullable=true

    - `isPublic`: `boolean`; not marked required; validation: none documented

    - `lineItems`: `array<CreateRFQLineItemDto>`; not marked required; validation: none documented

      - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `lineItems.specifications`: `string`; not marked required; validation: nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `RFQDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `title`: `string`; not marked required; validation: nullable=true

      - `description`: `string`; not marked required; validation: nullable=true

      - `status`: `RFQStatus`; not marked required; validation: none documented

      - `neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `expiryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<RFQLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.specifications`: `string`; not marked required; validation: nullable=true

        - `lineItems.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.minQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.maxQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.avgQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `acceptedQuoteId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `acceptedQuoteNumber`: `string`; not marked required; validation: nullable=true

      - `awardedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `awardedToSupplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `awardedToSupplierName`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `PATCH /api/RFQ/{id}/status`

- Summary: RFQ - UpdateRFQStatus

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `RFQStatus`

  Fields: none / not described.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `RFQDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `title`: `string`; not marked required; validation: nullable=true

      - `description`: `string`; not marked required; validation: nullable=true

      - `status`: `RFQStatus`; not marked required; validation: none documented

      - `neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `expiryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<RFQLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.specifications`: `string`; not marked required; validation: nullable=true

        - `lineItems.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.minQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.maxQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.avgQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `acceptedQuoteId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `acceptedQuoteNumber`: `string`; not marked required; validation: nullable=true

      - `awardedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `awardedToSupplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `awardedToSupplierName`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/RFQ/{id}/award`

- Summary: RFQ - AwardRFQ

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `RFQAwardDto`

  Fields:

    - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

    - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

    - `awardMessage`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `RFQDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `title`: `string`; not marked required; validation: nullable=true

      - `description`: `string`; not marked required; validation: nullable=true

      - `status`: `RFQStatus`; not marked required; validation: none documented

      - `neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `expiryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<RFQLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.specifications`: `string`; not marked required; validation: nullable=true

        - `lineItems.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.minQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.maxQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.avgQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `acceptedQuoteId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `acceptedQuoteNumber`: `string`; not marked required; validation: nullable=true

      - `awardedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `awardedToSupplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `awardedToSupplierName`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/RFQ/{id}/can-quote/{supplierId}`

- Summary: RFQ - CanSupplierQuote

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

  - `path supplierId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/RFQ/{id}/quotes`

- Summary: RFQ - GetQuotesForRFQ

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<RFQQuoteSummaryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]quoteNumber`: `string`; not marked required; validation: none documented

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]supplierName`: `string`; not marked required; validation: none documented

      - `[]totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]status`: `QuoteStatus`; not marked required; validation: none documented

      - `[]submittedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]validityDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]lineItemCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]isAwarded`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `PATCH /api/RFQ/{id}/extend-deadline`

- Summary: RFQ - ExtendRFQDeadline

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `string (date-time)`

  Fields: none / not described. Constraints: format=date-time

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `RFQDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `title`: `string`; not marked required; validation: nullable=true

      - `description`: `string`; not marked required; validation: nullable=true

      - `status`: `RFQStatus`; not marked required; validation: none documented

      - `neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `expiryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<RFQLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.specifications`: `string`; not marked required; validation: nullable=true

        - `lineItems.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.minQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.maxQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.avgQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `acceptedQuoteId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `acceptedQuoteNumber`: `string`; not marked required; validation: nullable=true

      - `awardedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `awardedToSupplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `awardedToSupplierName`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/RFQ/{id}/cancel`

- Summary: RFQ - CancelRFQ

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `string`

  Fields: none / not described.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `RFQDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `title`: `string`; not marked required; validation: nullable=true

      - `description`: `string`; not marked required; validation: nullable=true

      - `status`: `RFQStatus`; not marked required; validation: none documented

      - `neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `expiryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<RFQLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.targetPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.specifications`: `string`; not marked required; validation: nullable=true

        - `lineItems.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.minQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.maxQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `lineItems.avgQuotedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `quoteCount`: `integer (int32)`; not marked required; validation: format=int32

      - `acceptedQuoteId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `acceptedQuoteNumber`: `string`; not marked required; validation: nullable=true

      - `awardedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `awardedToSupplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `awardedToSupplierName`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/RFQ/search`

- Summary: RFQ - SearchRFQs

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `RFQFilterDto`

  Fields:

    - `buyerId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `statuses`: `array<RFQStatus>`; not marked required; validation: nullable=true

    - `fromDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `toDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `onlyPublic`: `boolean`; not marked required; validation: nullable=true

    - `onlyTargeted`: `boolean`; not marked required; validation: nullable=true

    - `page`: `integer (int32)`; not marked required; validation: format=int32

    - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

    - `sortBy`: `string`; not marked required; validation: nullable=true

    - `sortDescending`: `boolean`; not marked required; validation: none documented

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SearchResultOfRFQSummaryDto`

    Fields:

      - `items`: `array<RFQSummaryDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.rfqNumber`: `string`; not marked required; validation: none documented

        - `items.title`: `string`; not marked required; validation: nullable=true

        - `items.status`: `RFQStatus`; not marked required; validation: none documented

        - `items.neededByDate`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.lineItemCount`: `integer (int32)`; not marked required; validation: format=int32

        - `items.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `items.buyerName`: `string`; not marked required; validation: none documented

        - `items.hasQuotes`: `boolean`; not marked required; validation: none documented

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/RFQ/{id}/export-pdf`

- Summary: RFQ - ExportRFQToPdf

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `string (byte)`

    Fields: none / not described. Constraints: format=byte

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/RFQ/{id}/validate-ownership/{buyerId}`

- Summary: RFQ - ValidateRFQOwnership

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

  - `path buyerId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/RFQ/{id}/quote-count`

- Summary: RFQ - GetQuoteCount

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `integer (int32)`

    Fields: none / not described. Constraints: format=int32

- Error response shape: no error response is documented for this operation.

### Quotes (9 operations)

#### `GET /api/Quotes/{id}`

- Summary: Quotes - GetQuoteById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `QuoteDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `status`: `QuoteStatus`; not marked required; validation: none documented

      - `termsAndConditions`: `string`; not marked required; validation: none documented

      - `validityDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `deliveryTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `rfqTitle`: `string`; not marked required; validation: nullable=true

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierBusinessType`: `string`; not marked required; validation: nullable=true

      - `supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `lineItems`: `array<QuoteLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.quoteId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.stockAvailable`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `purchaseOrder`: `PurchaseOrderSummaryDto`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Quotes/rfq/{rfqId}`

- Summary: Quotes - GetQuotesByRFQ

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path rfqId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<QuoteDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]quoteNumber`: `string`; not marked required; validation: none documented

      - `[]totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]status`: `QuoteStatus`; not marked required; validation: none documented

      - `[]termsAndConditions`: `string`; not marked required; validation: none documented

      - `[]validityDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]paymentTerms`: `string`; not marked required; validation: nullable=true

      - `[]deliveryTerms`: `string`; not marked required; validation: nullable=true

      - `[]notes`: `string`; not marked required; validation: nullable=true

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]rfqNumber`: `string`; not marked required; validation: none documented

      - `[]rfqTitle`: `string`; not marked required; validation: nullable=true

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]supplierName`: `string`; not marked required; validation: none documented

      - `[]supplierBusinessType`: `string`; not marked required; validation: nullable=true

      - `[]supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]lineItems`: `array<QuoteLineItemDto>`; not marked required; validation: none documented

        - `[]lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.quoteId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.productName`: `string`; not marked required; validation: none documented

        - `[]lineItems.variantName`: `string`; not marked required; validation: none documented

        - `[]lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `[]lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `[]lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `[]lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `[]lineItems.currency`: `string`; not marked required; validation: none documented

        - `[]lineItems.stockAvailable`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]purchaseOrder`: `PurchaseOrderSummaryDto`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/Quotes/supplier/{supplierId}`

- Summary: Quotes - GetQuotesBySupplier

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path supplierId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<QuoteDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]quoteNumber`: `string`; not marked required; validation: none documented

      - `[]totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]status`: `QuoteStatus`; not marked required; validation: none documented

      - `[]termsAndConditions`: `string`; not marked required; validation: none documented

      - `[]validityDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]paymentTerms`: `string`; not marked required; validation: nullable=true

      - `[]deliveryTerms`: `string`; not marked required; validation: nullable=true

      - `[]notes`: `string`; not marked required; validation: nullable=true

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]rfqNumber`: `string`; not marked required; validation: none documented

      - `[]rfqTitle`: `string`; not marked required; validation: nullable=true

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]supplierName`: `string`; not marked required; validation: none documented

      - `[]supplierBusinessType`: `string`; not marked required; validation: nullable=true

      - `[]supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]lineItems`: `array<QuoteLineItemDto>`; not marked required; validation: none documented

        - `[]lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.quoteId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.productName`: `string`; not marked required; validation: none documented

        - `[]lineItems.variantName`: `string`; not marked required; validation: none documented

        - `[]lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `[]lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `[]lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `[]lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `[]lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `[]lineItems.currency`: `string`; not marked required; validation: none documented

        - `[]lineItems.stockAvailable`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]purchaseOrder`: `PurchaseOrderSummaryDto`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `POST /api/Quotes`

- Summary: Quotes - CreateQuote

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateQuoteDto`

  Fields:

    - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

    - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

    - `termsAndConditions`: `string`; not marked required; validation: none documented

    - `validityDate`: `string (date-time)`; not marked required; validation: format=date-time

    - `paymentTerms`: `string`; not marked required; validation: nullable=true

    - `deliveryTerms`: `string`; not marked required; validation: nullable=true

    - `notes`: `string`; not marked required; validation: nullable=true

    - `lineItems`: `array<CreateQuoteLineItemDto>`; not marked required; validation: none documented

      - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `QuoteDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `status`: `QuoteStatus`; not marked required; validation: none documented

      - `termsAndConditions`: `string`; not marked required; validation: none documented

      - `validityDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `deliveryTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `rfqTitle`: `string`; not marked required; validation: nullable=true

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierBusinessType`: `string`; not marked required; validation: nullable=true

      - `supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `lineItems`: `array<QuoteLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.quoteId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.stockAvailable`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `purchaseOrder`: `PurchaseOrderSummaryDto`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `PATCH /api/Quotes/{id}/status`

- Summary: Quotes - UpdateQuoteStatus

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateQuoteStatusDto`

  Fields:

    - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

    - `newStatus`: `QuoteStatus`; not marked required; validation: none documented

    - `reason`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `QuoteDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `status`: `QuoteStatus`; not marked required; validation: none documented

      - `termsAndConditions`: `string`; not marked required; validation: none documented

      - `validityDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `deliveryTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `rfqTitle`: `string`; not marked required; validation: nullable=true

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierBusinessType`: `string`; not marked required; validation: nullable=true

      - `supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `lineItems`: `array<QuoteLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.quoteId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.stockAvailable`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `purchaseOrder`: `PurchaseOrderSummaryDto`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Quotes/{id}/accept`

- Summary: Quotes - AcceptQuote

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PurchaseOrderDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `status`: `POStatus`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<PurchaseOrderLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.deliveredQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.remainingQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.deliveryStatus`: `DeliveryStatus`; not marked required; validation: nullable=true

        - `lineItems.expectedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `lineItems.actualDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `timeline`: `array<PurchaseOrderTimelineDto>`; not marked required; validation: none documented

        - `timeline.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `timeline.event`: `string`; not marked required; validation: none documented

        - `timeline.description`: `string`; not marked required; validation: none documented

        - `timeline.performedBy`: `string`; not marked required; validation: nullable=true

        - `timeline.performedByRole`: `string`; not marked required; validation: nullable=true

      - `payment`: `PaymentSummaryDto`; not marked required; validation: nullable=true

      - `shipping`: `ShippingSummaryDto`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/Quotes/compare/{rfqId}`

- Summary: Quotes - CompareQuotes

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path rfqId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `QuoteComparisonDto`

    Fields:

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `quotes`: `array<QuoteForComparisonDto>`; not marked required; validation: none documented

        - `quotes.id`: `integer (int32)`; not marked required; validation: format=int32

        - `quotes.quoteNumber`: `string`; not marked required; validation: none documented

        - `quotes.supplierId`: `integer (int32)`; not marked required; validation: format=int32

        - `quotes.supplierName`: `string`; not marked required; validation: none documented

        - `quotes.supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

        - `quotes.supplierResponseTimeHours`: `integer (int32)`; not marked required; validation: format=int32

        - `quotes.totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `quotes.validityDate`: `string (date-time)`; not marked required; validation: format=date-time

        - `quotes.paymentTerms`: `string`; not marked required; validation: nullable=true

        - `quotes.deliveryTerms`: `string`; not marked required; validation: nullable=true

        - `quotes.lineItems`: `array<QuoteLineItemComparisonDto>`; not marked required; validation: none documented

          - `quotes.lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `quotes.lineItems.productName`: `string`; not marked required; validation: none documented

          - `quotes.lineItems.variantName`: `string`; not marked required; validation: none documented

          - `quotes.lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

          - `quotes.lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

          - `quotes.lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

          - `quotes.lineItems.averageUnitPrice`: `number (decimal)`; not marked required; validation: format=decimal

          - `quotes.lineItems.priceDifference`: `number (decimal)`; not marked required; validation: format=decimal

        - `quotes.totalScore`: `number (decimal)`; not marked required; validation: format=decimal

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/Quotes/search`

- Summary: Quotes - SearchQuotes

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `QuoteFilterDto`

  Fields:

    - `rfqId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `statuses`: `array<QuoteStatus>`; not marked required; validation: nullable=true

    - `fromDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `toDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `minAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

    - `maxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

    - `hasPurchaseOrder`: `boolean`; not marked required; validation: nullable=true

    - `page`: `integer (int32)`; not marked required; validation: format=int32

    - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

    - `sortBy`: `string`; not marked required; validation: nullable=true

    - `sortDescending`: `boolean`; not marked required; validation: none documented

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SearchResultOfQuoteSummaryDto`

    Fields:

      - `items`: `array<QuoteSummaryDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.quoteNumber`: `string`; not marked required; validation: none documented

        - `items.totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.status`: `QuoteStatus`; not marked required; validation: none documented

        - `items.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.validityDate`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.rfqId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.rfqNumber`: `string`; not marked required; validation: none documented

        - `items.supplierId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.supplierName`: `string`; not marked required; validation: none documented

        - `items.lineItemCount`: `integer (int32)`; not marked required; validation: format=int32

        - `items.hasPurchaseOrder`: `boolean`; not marked required; validation: none documented

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/Quotes/analytics`

- Summary: Quotes - GetQuoteAnalytics

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query supplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query buyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `QuoteAnalyticsDto`

    Fields:

      - `totalQuotes`: `integer (int32)`; not marked required; validation: format=int32

      - `quotesByStatus`: `integer (int32)`; not marked required; validation: format=int32

      - `averageQuoteAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalQuoteAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `averageResponseTimeHours`: `number (double)`; not marked required; validation: format=double

      - `conversionRate`: `number (decimal)`; not marked required; validation: format=decimal

      - `quotesByCategory`: `object`; not marked required; validation: none documented

      - `monthlyStats`: `array<MonthlyQuoteStatsDto>`; not marked required; validation: none documented

        - `monthlyStats.month`: `string`; not marked required; validation: none documented

        - `monthlyStats.year`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.quoteCount`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `monthlyStats.acceptedCount`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.rejectedCount`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.pendingCount`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

### PurchaseOrder (15 operations)

#### `GET /api/PurchaseOrder/{id}`

- Summary: PurchaseOrder - GetPurchaseOrderById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PurchaseOrderDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `status`: `POStatus`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<PurchaseOrderLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.deliveredQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.remainingQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.deliveryStatus`: `DeliveryStatus`; not marked required; validation: nullable=true

        - `lineItems.expectedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `lineItems.actualDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `timeline`: `array<PurchaseOrderTimelineDto>`; not marked required; validation: none documented

        - `timeline.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `timeline.event`: `string`; not marked required; validation: none documented

        - `timeline.description`: `string`; not marked required; validation: none documented

        - `timeline.performedBy`: `string`; not marked required; validation: nullable=true

        - `timeline.performedByRole`: `string`; not marked required; validation: nullable=true

      - `payment`: `PaymentSummaryDto`; not marked required; validation: nullable=true

      - `shipping`: `ShippingSummaryDto`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/PurchaseOrder/number/{poNumber}`

- Summary: PurchaseOrder - GetPurchaseOrderByNumber

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path poNumber`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PurchaseOrderDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `status`: `POStatus`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<PurchaseOrderLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.deliveredQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.remainingQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.deliveryStatus`: `DeliveryStatus`; not marked required; validation: nullable=true

        - `lineItems.expectedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `lineItems.actualDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `timeline`: `array<PurchaseOrderTimelineDto>`; not marked required; validation: none documented

        - `timeline.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `timeline.event`: `string`; not marked required; validation: none documented

        - `timeline.description`: `string`; not marked required; validation: none documented

        - `timeline.performedBy`: `string`; not marked required; validation: nullable=true

        - `timeline.performedByRole`: `string`; not marked required; validation: nullable=true

      - `payment`: `PaymentSummaryDto`; not marked required; validation: nullable=true

      - `shipping`: `ShippingSummaryDto`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/PurchaseOrder/buyer/{buyerId}`

- Summary: PurchaseOrder - GetPurchaseOrdersByBuyer

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path buyerId`: `integer (int32)`; required; constraints: format=int32

  - `query BuyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query SupplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query Statuses`: `array<POStatus>`; optional/not marked required; constraints: nullable=true

  - `query FromDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query ToDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query MinAmount`: `number (decimal)`; optional/not marked required; constraints: format=decimal, nullable=true

  - `query MaxAmount`: `number (decimal)`; optional/not marked required; constraints: format=decimal, nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query SortBy`: `string`; optional/not marked required; constraints: nullable=true

  - `query SortDescending`: `boolean`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<PurchaseOrderSummaryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]poNumber`: `string`; not marked required; validation: none documented

      - `[]status`: `POStatus`; not marked required; validation: none documented

      - `[]totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]quoteId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]quoteNumber`: `string`; not marked required; validation: none documented

      - `[]buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]buyerName`: `string`; not marked required; validation: none documented

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]supplierName`: `string`; not marked required; validation: none documented

      - `[]lineItemCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]deliveredPercentage`: `integer (int32)`; not marked required; validation: format=int32

      - `[]paidPercentage`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/PurchaseOrder/supplier/{supplierId}`

- Summary: PurchaseOrder - GetPurchaseOrdersBySupplier

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path supplierId`: `integer (int32)`; required; constraints: format=int32

  - `query BuyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query SupplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query Statuses`: `array<POStatus>`; optional/not marked required; constraints: nullable=true

  - `query FromDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query ToDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query MinAmount`: `number (decimal)`; optional/not marked required; constraints: format=decimal, nullable=true

  - `query MaxAmount`: `number (decimal)`; optional/not marked required; constraints: format=decimal, nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query SortBy`: `string`; optional/not marked required; constraints: nullable=true

  - `query SortDescending`: `boolean`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<PurchaseOrderSummaryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]poNumber`: `string`; not marked required; validation: none documented

      - `[]status`: `POStatus`; not marked required; validation: none documented

      - `[]totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]quoteId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]quoteNumber`: `string`; not marked required; validation: none documented

      - `[]buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]buyerName`: `string`; not marked required; validation: none documented

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]supplierName`: `string`; not marked required; validation: none documented

      - `[]lineItemCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]deliveredPercentage`: `integer (int32)`; not marked required; validation: format=int32

      - `[]paidPercentage`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `POST /api/PurchaseOrder/create-from-quote/{quoteId}`

- Summary: PurchaseOrder - CreatePurchaseOrderFromQuote

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path quoteId`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreatePurchaseOrderDto`

  Fields:

    - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

    - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

    - `notes`: `string`; not marked required; validation: nullable=true

    - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

      - `shippingAddress.street`: `string`; not marked required; validation: none documented

      - `shippingAddress.city`: `string`; not marked required; validation: none documented

      - `shippingAddress.state`: `string`; not marked required; validation: none documented

      - `shippingAddress.country`: `string`; not marked required; validation: none documented

      - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

      - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

      - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

    - `billingAddress`: `BillingAddressDto`; not marked required; validation: none documented

      - `billingAddress.street`: `string`; not marked required; validation: none documented

      - `billingAddress.city`: `string`; not marked required; validation: none documented

      - `billingAddress.state`: `string`; not marked required; validation: none documented

      - `billingAddress.country`: `string`; not marked required; validation: none documented

      - `billingAddress.postalCode`: `string`; not marked required; validation: none documented

      - `billingAddress.contactName`: `string`; not marked required; validation: none documented

      - `billingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `billingAddress.taxId`: `string`; not marked required; validation: none documented

    - `paymentTerms`: `string`; not marked required; validation: nullable=true

    - `requestedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `PurchaseOrderDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `status`: `POStatus`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<PurchaseOrderLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.deliveredQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.remainingQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.deliveryStatus`: `DeliveryStatus`; not marked required; validation: nullable=true

        - `lineItems.expectedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `lineItems.actualDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `timeline`: `array<PurchaseOrderTimelineDto>`; not marked required; validation: none documented

        - `timeline.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `timeline.event`: `string`; not marked required; validation: none documented

        - `timeline.description`: `string`; not marked required; validation: none documented

        - `timeline.performedBy`: `string`; not marked required; validation: nullable=true

        - `timeline.performedByRole`: `string`; not marked required; validation: nullable=true

      - `payment`: `PaymentSummaryDto`; not marked required; validation: nullable=true

      - `shipping`: `ShippingSummaryDto`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `PATCH /api/PurchaseOrder/{id}/status`

- Summary: PurchaseOrder - UpdatePurchaseOrderStatus

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdatePurchaseOrderStatusDto`

  Fields:

    - `newStatus`: `POStatus`; not marked required; validation: none documented

    - `reason`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PurchaseOrderDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `status`: `POStatus`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<PurchaseOrderLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.deliveredQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.remainingQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.deliveryStatus`: `DeliveryStatus`; not marked required; validation: nullable=true

        - `lineItems.expectedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `lineItems.actualDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `timeline`: `array<PurchaseOrderTimelineDto>`; not marked required; validation: none documented

        - `timeline.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `timeline.event`: `string`; not marked required; validation: none documented

        - `timeline.description`: `string`; not marked required; validation: none documented

        - `timeline.performedBy`: `string`; not marked required; validation: nullable=true

        - `timeline.performedByRole`: `string`; not marked required; validation: nullable=true

      - `payment`: `PaymentSummaryDto`; not marked required; validation: nullable=true

      - `shipping`: `ShippingSummaryDto`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/PurchaseOrder/{id}/confirm-delivery`

- Summary: PurchaseOrder - ConfirmDelivery

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `DeliveryConfirmationDto`

  Fields:

    - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

    - `items`: `array<DeliveryItemDto>`; not marked required; validation: none documented

      - `items.lineItemId`: `integer (int32)`; not marked required; validation: format=int32

      - `items.quantityDelivered`: `integer (int32)`; not marked required; validation: format=int32

      - `items.condition`: `string`; not marked required; validation: nullable=true

    - `carrier`: `string`; not marked required; validation: nullable=true

    - `trackingNumber`: `string`; not marked required; validation: nullable=true

    - `receivedBy`: `string`; not marked required; validation: nullable=true

    - `notes`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PurchaseOrderDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `status`: `POStatus`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<PurchaseOrderLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.deliveredQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.remainingQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.deliveryStatus`: `DeliveryStatus`; not marked required; validation: nullable=true

        - `lineItems.expectedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `lineItems.actualDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `timeline`: `array<PurchaseOrderTimelineDto>`; not marked required; validation: none documented

        - `timeline.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `timeline.event`: `string`; not marked required; validation: none documented

        - `timeline.description`: `string`; not marked required; validation: none documented

        - `timeline.performedBy`: `string`; not marked required; validation: nullable=true

        - `timeline.performedByRole`: `string`; not marked required; validation: nullable=true

      - `payment`: `PaymentSummaryDto`; not marked required; validation: nullable=true

      - `shipping`: `ShippingSummaryDto`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `PATCH /api/PurchaseOrder/{id}/shipping`

- Summary: PurchaseOrder - UpdateShippingInfo

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateShippingDto`

  Fields:

    - `shippingMethod`: `string`; not marked required; validation: nullable=true

    - `carrier`: `string`; not marked required; validation: nullable=true

    - `trackingNumber`: `string`; not marked required; validation: nullable=true

    - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PurchaseOrderDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `status`: `POStatus`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<PurchaseOrderLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.deliveredQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.remainingQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.deliveryStatus`: `DeliveryStatus`; not marked required; validation: nullable=true

        - `lineItems.expectedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `lineItems.actualDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `timeline`: `array<PurchaseOrderTimelineDto>`; not marked required; validation: none documented

        - `timeline.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `timeline.event`: `string`; not marked required; validation: none documented

        - `timeline.description`: `string`; not marked required; validation: none documented

        - `timeline.performedBy`: `string`; not marked required; validation: nullable=true

        - `timeline.performedByRole`: `string`; not marked required; validation: nullable=true

      - `payment`: `PaymentSummaryDto`; not marked required; validation: nullable=true

      - `shipping`: `ShippingSummaryDto`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/PurchaseOrder/{id}/cancel`

- Summary: PurchaseOrder - CancelPurchaseOrder

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `string`

  Fields: none / not described.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PurchaseOrderDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `status`: `POStatus`; not marked required; validation: none documented

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `quoteId`: `integer (int32)`; not marked required; validation: format=int32

      - `quoteNumber`: `string`; not marked required; validation: none documented

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32

      - `rfqNumber`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerCompany`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierCompany`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<PurchaseOrderLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `lineItems.unitOfMeasure`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.currency`: `string`; not marked required; validation: none documented

        - `lineItems.deliveredQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.remainingQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `lineItems.deliveryStatus`: `DeliveryStatus`; not marked required; validation: nullable=true

        - `lineItems.expectedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `lineItems.actualDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `timeline`: `array<PurchaseOrderTimelineDto>`; not marked required; validation: none documented

        - `timeline.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `timeline.event`: `string`; not marked required; validation: none documented

        - `timeline.description`: `string`; not marked required; validation: none documented

        - `timeline.performedBy`: `string`; not marked required; validation: nullable=true

        - `timeline.performedByRole`: `string`; not marked required; validation: nullable=true

      - `payment`: `PaymentSummaryDto`; not marked required; validation: nullable=true

      - `shipping`: `ShippingSummaryDto`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/PurchaseOrder/{id}/invoice`

- Summary: PurchaseOrder - GenerateInvoice

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `string (byte)`

    Fields: none / not described. Constraints: format=byte

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/PurchaseOrder/{id}/packing-slip`

- Summary: PurchaseOrder - GeneratePackingSlip

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `string (byte)`

    Fields: none / not described. Constraints: format=byte

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/PurchaseOrder/search`

- Summary: PurchaseOrder - SearchPurchaseOrders

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `PurchaseOrderFilterDto`

  Fields:

    - `buyerId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `statuses`: `array<POStatus>`; not marked required; validation: nullable=true

    - `fromDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `toDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `minAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

    - `maxAmount`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

    - `page`: `integer (int32)`; not marked required; validation: format=int32

    - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

    - `sortBy`: `string`; not marked required; validation: nullable=true

    - `sortDescending`: `boolean`; not marked required; validation: none documented

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SearchResultOfPurchaseOrderSummaryDto`

    Fields:

      - `items`: `array<PurchaseOrderSummaryDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.poNumber`: `string`; not marked required; validation: none documented

        - `items.status`: `POStatus`; not marked required; validation: none documented

        - `items.totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `items.quoteId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.quoteNumber`: `string`; not marked required; validation: none documented

        - `items.buyerId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.buyerName`: `string`; not marked required; validation: none documented

        - `items.supplierId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.supplierName`: `string`; not marked required; validation: none documented

        - `items.lineItemCount`: `integer (int32)`; not marked required; validation: format=int32

        - `items.deliveredPercentage`: `integer (int32)`; not marked required; validation: format=int32

        - `items.paidPercentage`: `integer (int32)`; not marked required; validation: format=int32

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/PurchaseOrder/analytics`

- Summary: PurchaseOrder - GetPurchaseOrderAnalytics

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query buyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query supplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PurchaseOrderAnalyticsDto`

    Fields:

      - `totalOrders`: `integer (int32)`; not marked required; validation: format=int32

      - `totalValue`: `number (decimal)`; not marked required; validation: format=decimal

      - `pendingOrders`: `integer (int32)`; not marked required; validation: format=int32

      - `completedOrders`: `integer (int32)`; not marked required; validation: format=int32

      - `cancelledOrders`: `integer (int32)`; not marked required; validation: format=int32

      - `averageOrderValue`: `number (decimal)`; not marked required; validation: format=decimal

      - `averageFulfillmentDays`: `number (double)`; not marked required; validation: format=double

      - `ordersByStatus`: `object`; not marked required; validation: none documented

      - `monthlyStats`: `array<MonthlyOrderStatsDto>`; not marked required; validation: none documented

        - `monthlyStats.month`: `string`; not marked required; validation: none documented

        - `monthlyStats.year`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.orderCount`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.totalValue`: `number (decimal)`; not marked required; validation: format=decimal

        - `monthlyStats.completedCount`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.cancelledCount`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/PurchaseOrder/{id}/validate-ownership`

- Summary: PurchaseOrder - ValidatePurchaseOrderOwnership

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

  - `query companyId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query role`: `string`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/PurchaseOrder/{id}/delivery-progress`

- Summary: PurchaseOrder - GetDeliveryProgress

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `integer (int32)`

    Fields: none / not described. Constraints: format=int32

- Error response shape: no error response is documented for this operation.

### Payment (19 operations)

#### `GET /api/Payment/{id}`

- Summary: Payment - GetPaymentById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PaymentDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `paymentNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `payerId`: `integer (int32)`; not marked required; validation: format=int32

      - `payerName`: `string`; not marked required; validation: none documented

      - `payeeId`: `integer (int32)`; not marked required; validation: format=int32

      - `payeeName`: `string`; not marked required; validation: none documented

      - `amount`: `number (decimal)`; not marked required; validation: format=decimal

      - `currency`: `string`; not marked required; validation: none documented

      - `method`: `string`; not marked required; validation: none documented

      - `status`: `PaymentStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `transactionId`: `string`; not marked required; validation: nullable=true

      - `gatewayResponse`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Payment/number/{paymentNumber}`

- Summary: Payment - GetPaymentByNumber

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path paymentNumber`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PaymentDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `paymentNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `payerId`: `integer (int32)`; not marked required; validation: format=int32

      - `payerName`: `string`; not marked required; validation: none documented

      - `payeeId`: `integer (int32)`; not marked required; validation: format=int32

      - `payeeName`: `string`; not marked required; validation: none documented

      - `amount`: `number (decimal)`; not marked required; validation: format=decimal

      - `currency`: `string`; not marked required; validation: none documented

      - `method`: `string`; not marked required; validation: none documented

      - `status`: `PaymentStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `transactionId`: `string`; not marked required; validation: nullable=true

      - `gatewayResponse`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Payment/order/{orderId}`

- Summary: Payment - GetPaymentsByOrder

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path orderId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<PaymentDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]paymentNumber`: `string`; not marked required; validation: none documented

      - `[]purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]poNumber`: `string`; not marked required; validation: none documented

      - `[]payerId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]payerName`: `string`; not marked required; validation: none documented

      - `[]payeeId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]payeeName`: `string`; not marked required; validation: none documented

      - `[]amount`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]currency`: `string`; not marked required; validation: none documented

      - `[]method`: `string`; not marked required; validation: none documented

      - `[]status`: `PaymentStatus`; not marked required; validation: none documented

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]transactionId`: `string`; not marked required; validation: nullable=true

      - `[]gatewayResponse`: `string`; not marked required; validation: nullable=true

      - `[]notes`: `string`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/Payment/payer/{payerId}`

- Summary: Payment - GetPaymentsByPayer

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path payerId`: `integer (int32)`; required; constraints: format=int32

  - `query PurchaseOrderId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query PayerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query PayeeId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query Statuses`: `array<PaymentStatus>`; optional/not marked required; constraints: nullable=true

  - `query FromDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query ToDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<PaymentDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]paymentNumber`: `string`; not marked required; validation: none documented

      - `[]purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]poNumber`: `string`; not marked required; validation: none documented

      - `[]payerId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]payerName`: `string`; not marked required; validation: none documented

      - `[]payeeId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]payeeName`: `string`; not marked required; validation: none documented

      - `[]amount`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]currency`: `string`; not marked required; validation: none documented

      - `[]method`: `string`; not marked required; validation: none documented

      - `[]status`: `PaymentStatus`; not marked required; validation: none documented

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]transactionId`: `string`; not marked required; validation: nullable=true

      - `[]gatewayResponse`: `string`; not marked required; validation: nullable=true

      - `[]notes`: `string`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `POST /api/Payment`

- Summary: Payment - CreatePayment

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreatePaymentDto`

  Fields:

    - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

    - `payerId`: `integer (int32)`; not marked required; validation: format=int32

    - `amount`: `number (decimal)`; not marked required; validation: format=decimal

    - `method`: `PayMethod`; not marked required; validation: none documented

    - `notes`: `string`; not marked required; validation: nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `PaymentDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `paymentNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `payerId`: `integer (int32)`; not marked required; validation: format=int32

      - `payerName`: `string`; not marked required; validation: none documented

      - `payeeId`: `integer (int32)`; not marked required; validation: format=int32

      - `payeeName`: `string`; not marked required; validation: none documented

      - `amount`: `number (decimal)`; not marked required; validation: format=decimal

      - `currency`: `string`; not marked required; validation: none documented

      - `method`: `string`; not marked required; validation: none documented

      - `status`: `PaymentStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `transactionId`: `string`; not marked required; validation: nullable=true

      - `gatewayResponse`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Payment/{id}/process`

- Summary: Payment - ProcessPayment

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ProcessPaymentDto`

  Fields:

    - `paymentId`: `integer (int32)`; not marked required; validation: format=int32

    - `gatewayToken`: `string`; not marked required; validation: nullable=true

    - `paymentDetails`: `object`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PaymentDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `paymentNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `payerId`: `integer (int32)`; not marked required; validation: format=int32

      - `payerName`: `string`; not marked required; validation: none documented

      - `payeeId`: `integer (int32)`; not marked required; validation: format=int32

      - `payeeName`: `string`; not marked required; validation: none documented

      - `amount`: `number (decimal)`; not marked required; validation: format=decimal

      - `currency`: `string`; not marked required; validation: none documented

      - `method`: `string`; not marked required; validation: none documented

      - `status`: `PaymentStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `transactionId`: `string`; not marked required; validation: nullable=true

      - `gatewayResponse`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Payment/{id}/confirm`

- Summary: Payment - ConfirmPayment

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `PaymentConfirmationDto`

  Fields:

    - `paymentId`: `integer (int32)`; not marked required; validation: format=int32

    - `transactionId`: `string`; not marked required; validation: none documented

    - `paymentDate`: `string (date-time)`; not marked required; validation: format=date-time

    - `gatewayResponse`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PaymentDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `paymentNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `payerId`: `integer (int32)`; not marked required; validation: format=int32

      - `payerName`: `string`; not marked required; validation: none documented

      - `payeeId`: `integer (int32)`; not marked required; validation: format=int32

      - `payeeName`: `string`; not marked required; validation: none documented

      - `amount`: `number (decimal)`; not marked required; validation: format=decimal

      - `currency`: `string`; not marked required; validation: none documented

      - `method`: `string`; not marked required; validation: none documented

      - `status`: `PaymentStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `transactionId`: `string`; not marked required; validation: nullable=true

      - `gatewayResponse`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Payment/{id}/refund`

- Summary: Payment - RefundPayment

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `RefundPaymentDto`

  Fields:

    - `paymentId`: `integer (int32)`; not marked required; validation: format=int32

    - `amount`: `number (decimal)`; not marked required; validation: format=decimal

    - `reason`: `string`; not marked required; validation: none documented

    - `requestedBy`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PaymentDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `paymentNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `payerId`: `integer (int32)`; not marked required; validation: format=int32

      - `payerName`: `string`; not marked required; validation: none documented

      - `payeeId`: `integer (int32)`; not marked required; validation: format=int32

      - `payeeName`: `string`; not marked required; validation: none documented

      - `amount`: `number (decimal)`; not marked required; validation: format=decimal

      - `currency`: `string`; not marked required; validation: none documented

      - `method`: `string`; not marked required; validation: none documented

      - `status`: `PaymentStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `transactionId`: `string`; not marked required; validation: nullable=true

      - `gatewayResponse`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Payment/{id}/cancel`

- Summary: Payment - CancelPayment

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `string`

  Fields: none / not described.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PaymentDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `paymentNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `payerId`: `integer (int32)`; not marked required; validation: format=int32

      - `payerName`: `string`; not marked required; validation: none documented

      - `payeeId`: `integer (int32)`; not marked required; validation: format=int32

      - `payeeName`: `string`; not marked required; validation: none documented

      - `amount`: `number (decimal)`; not marked required; validation: format=decimal

      - `currency`: `string`; not marked required; validation: none documented

      - `method`: `string`; not marked required; validation: none documented

      - `status`: `PaymentStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `transactionId`: `string`; not marked required; validation: nullable=true

      - `gatewayResponse`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/Payment/methods/user/{userId}`

- Summary: Payment - GetUserPaymentMethods

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<PaymentMethodDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]userId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]methodType`: `string`; not marked required; validation: none documented

      - `[]lastFour`: `string`; not marked required; validation: nullable=true

      - `[]cardType`: `string`; not marked required; validation: nullable=true

      - `[]expiryMonth`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]expiryYear`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]isDefault`: `boolean`; not marked required; validation: none documented

      - `[]isValid`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/Payment/methods`

- Summary: Payment - AddPaymentMethod

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `AddPaymentMethodDto`

  Fields:

    - `userId`: `integer (int32)`; not marked required; validation: format=int32

    - `methodType`: `string`; not marked required; validation: none documented

    - `token`: `string`; not marked required; validation: nullable=true

    - `setAsDefault`: `boolean`; not marked required; validation: none documented

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `PaymentMethodDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `methodType`: `string`; not marked required; validation: none documented

      - `lastFour`: `string`; not marked required; validation: nullable=true

      - `cardType`: `string`; not marked required; validation: nullable=true

      - `expiryMonth`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `expiryYear`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isDefault`: `boolean`; not marked required; validation: none documented

      - `isValid`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `DELETE /api/Payment/methods/{methodId}`

- Summary: Payment - RemovePaymentMethod

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path methodId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/Payment/methods/{methodId}/default`

- Summary: Payment - SetDefaultPaymentMethod

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path methodId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PaymentMethodDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `methodType`: `string`; not marked required; validation: none documented

      - `lastFour`: `string`; not marked required; validation: nullable=true

      - `cardType`: `string`; not marked required; validation: nullable=true

      - `expiryMonth`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `expiryYear`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isDefault`: `boolean`; not marked required; validation: none documented

      - `isValid`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Payment/{id}/gateway/initialize`

- Summary: Payment - InitializeGatewayPayment

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

  - `query returnUrl`: `string`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `string`

    Fields: none / not described.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/Payment/webhook/{gatewayName}`

- Summary: Payment - HandleGatewayWebhook

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path gatewayName`: `string`; required; constraints: none documented

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `unspecified`

  Fields: none / not described.

- Responses:

  - `200` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Payment/{id}/validate`

- Summary: Payment - ValidatePayment

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Payment/{id}/status`

- Summary: Payment - GetPaymentStatus

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PaymentStatus`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Payment/analytics`

- Summary: Payment - GetPaymentAnalytics

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query payerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query payeeId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `PaymentAnalyticsDto`

    Fields:

      - `totalTransactions`: `integer (int32)`; not marked required; validation: format=int32

      - `totalVolume`: `number (decimal)`; not marked required; validation: format=decimal

      - `successfulTransactions`: `integer (int32)`; not marked required; validation: format=int32

      - `failedTransactions`: `integer (int32)`; not marked required; validation: format=int32

      - `refundedTransactions`: `integer (int32)`; not marked required; validation: format=int32

      - `volumeByMethod`: `object`; not marked required; validation: none documented

      - `monthlyStats`: `array<MonthlyPaymentStatsDto>`; not marked required; validation: none documented

        - `monthlyStats.month`: `string`; not marked required; validation: none documented

        - `monthlyStats.year`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.transactionCount`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.totalVolume`: `number (decimal)`; not marked required; validation: format=decimal

        - `monthlyStats.averageValue`: `number (decimal)`; not marked required; validation: format=decimal

- Error response shape: no error response is documented for this operation.

#### `POST /api/Payment/search`

- Summary: Payment - SearchPayments

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `PaymentFilterDto`

  Fields:

    - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `payerId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `payeeId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `statuses`: `array<PaymentStatus>`; not marked required; validation: nullable=true

    - `fromDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `toDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `page`: `integer (int32)`; not marked required; validation: format=int32

    - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SearchResultOfPaymentDto`

    Fields:

      - `items`: `array<PaymentDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.paymentNumber`: `string`; not marked required; validation: none documented

        - `items.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.poNumber`: `string`; not marked required; validation: none documented

        - `items.payerId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.payerName`: `string`; not marked required; validation: none documented

        - `items.payeeId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.payeeName`: `string`; not marked required; validation: none documented

        - `items.amount`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.currency`: `string`; not marked required; validation: none documented

        - `items.method`: `string`; not marked required; validation: none documented

        - `items.status`: `PaymentStatus`; not marked required; validation: none documented

        - `items.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.completedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `items.transactionId`: `string`; not marked required; validation: nullable=true

        - `items.gatewayResponse`: `string`; not marked required; validation: nullable=true

        - `items.notes`: `string`; not marked required; validation: nullable=true

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

### Shipping (18 operations)

#### `GET /api/Shipping/{id}`

- Summary: Shipping - GetShippingById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ShippingDetailDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `shippingMethod`: `string`; not marked required; validation: none documented

      - `carrier`: `string`; not marked required; validation: none documented

      - `trackingNumber`: `string`; not marked required; validation: nullable=true

      - `trackingUrl`: `string`; not marked required; validation: nullable=true

      - `status`: `ShippingStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `receivedBy`: `string`; not marked required; validation: nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

        - `shippingAddress.street`: `string`; not marked required; validation: none documented

        - `shippingAddress.city`: `string`; not marked required; validation: none documented

        - `shippingAddress.state`: `string`; not marked required; validation: none documented

        - `shippingAddress.country`: `string`; not marked required; validation: none documented

        - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

        - `packages.id`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.packageId`: `string`; not marked required; validation: nullable=true

        - `packages.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

        - `packages.dimensions`: `string`; not marked required; validation: nullable=true

        - `packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

          - `packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `packages.items.productName`: `string`; not marked required; validation: none documented

          - `packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

        - `history.id`: `integer (int32)`; not marked required; validation: format=int32

        - `history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `history.status`: `string`; not marked required; validation: none documented

        - `history.location`: `string`; not marked required; validation: none documented

        - `history.description`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Shipping/order/{orderId}`

- Summary: Shipping - GetShippingByOrder

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path orderId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ShippingDetailDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `shippingMethod`: `string`; not marked required; validation: none documented

      - `carrier`: `string`; not marked required; validation: none documented

      - `trackingNumber`: `string`; not marked required; validation: nullable=true

      - `trackingUrl`: `string`; not marked required; validation: nullable=true

      - `status`: `ShippingStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `receivedBy`: `string`; not marked required; validation: nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

        - `shippingAddress.street`: `string`; not marked required; validation: none documented

        - `shippingAddress.city`: `string`; not marked required; validation: none documented

        - `shippingAddress.state`: `string`; not marked required; validation: none documented

        - `shippingAddress.country`: `string`; not marked required; validation: none documented

        - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

        - `packages.id`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.packageId`: `string`; not marked required; validation: nullable=true

        - `packages.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

        - `packages.dimensions`: `string`; not marked required; validation: nullable=true

        - `packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

          - `packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `packages.items.productName`: `string`; not marked required; validation: none documented

          - `packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

        - `history.id`: `integer (int32)`; not marked required; validation: format=int32

        - `history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `history.status`: `string`; not marked required; validation: none documented

        - `history.location`: `string`; not marked required; validation: none documented

        - `history.description`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Shipping/tracking/{trackingNumber}`

- Summary: Shipping - GetShippingByTracking

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path trackingNumber`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ShippingDetailDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `shippingMethod`: `string`; not marked required; validation: none documented

      - `carrier`: `string`; not marked required; validation: none documented

      - `trackingNumber`: `string`; not marked required; validation: nullable=true

      - `trackingUrl`: `string`; not marked required; validation: nullable=true

      - `status`: `ShippingStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `receivedBy`: `string`; not marked required; validation: nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

        - `shippingAddress.street`: `string`; not marked required; validation: none documented

        - `shippingAddress.city`: `string`; not marked required; validation: none documented

        - `shippingAddress.state`: `string`; not marked required; validation: none documented

        - `shippingAddress.country`: `string`; not marked required; validation: none documented

        - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

        - `packages.id`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.packageId`: `string`; not marked required; validation: nullable=true

        - `packages.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

        - `packages.dimensions`: `string`; not marked required; validation: nullable=true

        - `packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

          - `packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `packages.items.productName`: `string`; not marked required; validation: none documented

          - `packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

        - `history.id`: `integer (int32)`; not marked required; validation: format=int32

        - `history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `history.status`: `string`; not marked required; validation: none documented

        - `history.location`: `string`; not marked required; validation: none documented

        - `history.description`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Shipping/active`

- Summary: Shipping - GetActiveShipments

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query supplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<ShippingDetailDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]poNumber`: `string`; not marked required; validation: none documented

      - `[]shippingMethod`: `string`; not marked required; validation: none documented

      - `[]carrier`: `string`; not marked required; validation: none documented

      - `[]trackingNumber`: `string`; not marked required; validation: nullable=true

      - `[]trackingUrl`: `string`; not marked required; validation: nullable=true

      - `[]status`: `ShippingStatus`; not marked required; validation: none documented

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]receivedBy`: `string`; not marked required; validation: nullable=true

      - `[]shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

        - `[]shippingAddress.street`: `string`; not marked required; validation: none documented

        - `[]shippingAddress.city`: `string`; not marked required; validation: none documented

        - `[]shippingAddress.state`: `string`; not marked required; validation: none documented

        - `[]shippingAddress.country`: `string`; not marked required; validation: none documented

        - `[]shippingAddress.postalCode`: `string`; not marked required; validation: none documented

        - `[]shippingAddress.contactName`: `string`; not marked required; validation: none documented

        - `[]shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `[]packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

        - `[]packages.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]packages.packageId`: `string`; not marked required; validation: nullable=true

        - `[]packages.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `[]packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

        - `[]packages.dimensions`: `string`; not marked required; validation: nullable=true

        - `[]packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

          - `[]packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `[]packages.items.productName`: `string`; not marked required; validation: none documented

          - `[]packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

        - `[]history.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `[]history.status`: `string`; not marked required; validation: none documented

        - `[]history.location`: `string`; not marked required; validation: none documented

        - `[]history.description`: `string`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `POST /api/Shipping`

- Summary: Shipping - CreateShipping

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateShippingDto`

  Fields:

    - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

    - `shippingMethod`: `string`; not marked required; validation: none documented

    - `carrier`: `string`; not marked required; validation: none documented

    - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

      - `shippingAddress.street`: `string`; not marked required; validation: none documented

      - `shippingAddress.city`: `string`; not marked required; validation: none documented

      - `shippingAddress.state`: `string`; not marked required; validation: none documented

      - `shippingAddress.country`: `string`; not marked required; validation: none documented

      - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

      - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

      - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

    - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `ShippingDetailDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `shippingMethod`: `string`; not marked required; validation: none documented

      - `carrier`: `string`; not marked required; validation: none documented

      - `trackingNumber`: `string`; not marked required; validation: nullable=true

      - `trackingUrl`: `string`; not marked required; validation: nullable=true

      - `status`: `ShippingStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `receivedBy`: `string`; not marked required; validation: nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

        - `shippingAddress.street`: `string`; not marked required; validation: none documented

        - `shippingAddress.city`: `string`; not marked required; validation: none documented

        - `shippingAddress.state`: `string`; not marked required; validation: none documented

        - `shippingAddress.country`: `string`; not marked required; validation: none documented

        - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

        - `packages.id`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.packageId`: `string`; not marked required; validation: nullable=true

        - `packages.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

        - `packages.dimensions`: `string`; not marked required; validation: nullable=true

        - `packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

          - `packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `packages.items.productName`: `string`; not marked required; validation: none documented

          - `packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

        - `history.id`: `integer (int32)`; not marked required; validation: format=int32

        - `history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `history.status`: `string`; not marked required; validation: none documented

        - `history.location`: `string`; not marked required; validation: none documented

        - `history.description`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `PUT /api/Shipping`

- Summary: Shipping - UpdateShippingInfo

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateShippingInfoDto`

  Fields:

    - `shippingId`: `integer (int32)`; not marked required; validation: format=int32

    - `trackingNumber`: `string`; not marked required; validation: nullable=true

    - `trackingUrl`: `string`; not marked required; validation: nullable=true

    - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ShippingDetailDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `shippingMethod`: `string`; not marked required; validation: none documented

      - `carrier`: `string`; not marked required; validation: none documented

      - `trackingNumber`: `string`; not marked required; validation: nullable=true

      - `trackingUrl`: `string`; not marked required; validation: nullable=true

      - `status`: `ShippingStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `receivedBy`: `string`; not marked required; validation: nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

        - `shippingAddress.street`: `string`; not marked required; validation: none documented

        - `shippingAddress.city`: `string`; not marked required; validation: none documented

        - `shippingAddress.state`: `string`; not marked required; validation: none documented

        - `shippingAddress.country`: `string`; not marked required; validation: none documented

        - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

        - `packages.id`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.packageId`: `string`; not marked required; validation: nullable=true

        - `packages.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

        - `packages.dimensions`: `string`; not marked required; validation: nullable=true

        - `packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

          - `packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `packages.items.productName`: `string`; not marked required; validation: none documented

          - `packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

        - `history.id`: `integer (int32)`; not marked required; validation: format=int32

        - `history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `history.status`: `string`; not marked required; validation: none documented

        - `history.location`: `string`; not marked required; validation: none documented

        - `history.description`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Shipping/{id}/ship`

- Summary: Shipping - MarkAsShipped

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `string`

  Fields: none / not described.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ShippingDetailDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `shippingMethod`: `string`; not marked required; validation: none documented

      - `carrier`: `string`; not marked required; validation: none documented

      - `trackingNumber`: `string`; not marked required; validation: nullable=true

      - `trackingUrl`: `string`; not marked required; validation: nullable=true

      - `status`: `ShippingStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `receivedBy`: `string`; not marked required; validation: nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

        - `shippingAddress.street`: `string`; not marked required; validation: none documented

        - `shippingAddress.city`: `string`; not marked required; validation: none documented

        - `shippingAddress.state`: `string`; not marked required; validation: none documented

        - `shippingAddress.country`: `string`; not marked required; validation: none documented

        - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

        - `packages.id`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.packageId`: `string`; not marked required; validation: nullable=true

        - `packages.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

        - `packages.dimensions`: `string`; not marked required; validation: nullable=true

        - `packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

          - `packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `packages.items.productName`: `string`; not marked required; validation: none documented

          - `packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

        - `history.id`: `integer (int32)`; not marked required; validation: format=int32

        - `history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `history.status`: `string`; not marked required; validation: none documented

        - `history.location`: `string`; not marked required; validation: none documented

        - `history.description`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Shipping/{id}/confirm-delivery`

- Summary: Shipping - ConfirmDelivery

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ConfirmDeliveryDto`

  Fields:

    - `shippingId`: `integer (int32)`; not marked required; validation: format=int32

    - `deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time

    - `receivedBy`: `string`; not marked required; validation: nullable=true

    - `notes`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ShippingDetailDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `shippingMethod`: `string`; not marked required; validation: none documented

      - `carrier`: `string`; not marked required; validation: none documented

      - `trackingNumber`: `string`; not marked required; validation: nullable=true

      - `trackingUrl`: `string`; not marked required; validation: nullable=true

      - `status`: `ShippingStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `receivedBy`: `string`; not marked required; validation: nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

        - `shippingAddress.street`: `string`; not marked required; validation: none documented

        - `shippingAddress.city`: `string`; not marked required; validation: none documented

        - `shippingAddress.state`: `string`; not marked required; validation: none documented

        - `shippingAddress.country`: `string`; not marked required; validation: none documented

        - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

        - `packages.id`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.packageId`: `string`; not marked required; validation: nullable=true

        - `packages.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

        - `packages.dimensions`: `string`; not marked required; validation: nullable=true

        - `packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

          - `packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `packages.items.productName`: `string`; not marked required; validation: none documented

          - `packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

        - `history.id`: `integer (int32)`; not marked required; validation: format=int32

        - `history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `history.status`: `string`; not marked required; validation: none documented

        - `history.location`: `string`; not marked required; validation: none documented

        - `history.description`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Shipping/{id}/cancel`

- Summary: Shipping - CancelShipping

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `string`

  Fields: none / not described.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ShippingDetailDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `shippingMethod`: `string`; not marked required; validation: none documented

      - `carrier`: `string`; not marked required; validation: none documented

      - `trackingNumber`: `string`; not marked required; validation: nullable=true

      - `trackingUrl`: `string`; not marked required; validation: nullable=true

      - `status`: `ShippingStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `receivedBy`: `string`; not marked required; validation: nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

        - `shippingAddress.street`: `string`; not marked required; validation: none documented

        - `shippingAddress.city`: `string`; not marked required; validation: none documented

        - `shippingAddress.state`: `string`; not marked required; validation: none documented

        - `shippingAddress.country`: `string`; not marked required; validation: none documented

        - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

        - `packages.id`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.packageId`: `string`; not marked required; validation: nullable=true

        - `packages.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

        - `packages.dimensions`: `string`; not marked required; validation: nullable=true

        - `packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

          - `packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `packages.items.productName`: `string`; not marked required; validation: none documented

          - `packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

        - `history.id`: `integer (int32)`; not marked required; validation: format=int32

        - `history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `history.status`: `string`; not marked required; validation: none documented

        - `history.location`: `string`; not marked required; validation: none documented

        - `history.description`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Shipping/{shippingId}/packages`

- Summary: Shipping - AddPackage

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path shippingId`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ShippingPackageDto`

  Fields:

    - `id`: `integer (int32)`; not marked required; validation: format=int32

    - `shippingId`: `integer (int32)`; not marked required; validation: format=int32

    - `packageId`: `string`; not marked required; validation: nullable=true

    - `trackingNumber`: `string`; not marked required; validation: nullable=true

    - `weight`: `number (decimal)`; not marked required; validation: format=decimal

    - `dimensions`: `string`; not marked required; validation: nullable=true

    - `items`: `array<PackageItemDto>`; not marked required; validation: none documented

      - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `items.productName`: `string`; not marked required; validation: none documented

      - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `ShippingPackageDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `shippingId`: `integer (int32)`; not marked required; validation: format=int32

      - `packageId`: `string`; not marked required; validation: nullable=true

      - `trackingNumber`: `string`; not marked required; validation: nullable=true

      - `weight`: `number (decimal)`; not marked required; validation: format=decimal

      - `dimensions`: `string`; not marked required; validation: nullable=true

      - `items`: `array<PackageItemDto>`; not marked required; validation: none documented

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/Shipping/packages/{packageId}`

- Summary: Shipping - RemovePackage

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path packageId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/Shipping/rates/calculate`

- Summary: Shipping - CalculateShippingRates

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ShippingRateRequestDto`

  Fields:

    - `origin`: `AddressDto`; not marked required; validation: none documented

      - `origin.street`: `string`; not marked required; validation: none documented

      - `origin.city`: `string`; not marked required; validation: none documented

      - `origin.state`: `string`; not marked required; validation: none documented

      - `origin.country`: `string`; not marked required; validation: none documented

      - `origin.postalCode`: `string`; not marked required; validation: none documented

    - `destination`: `AddressDto`; not marked required; validation: none documented

      - `destination.street`: `string`; not marked required; validation: none documented

      - `destination.city`: `string`; not marked required; validation: none documented

      - `destination.state`: `string`; not marked required; validation: none documented

      - `destination.country`: `string`; not marked required; validation: none documented

      - `destination.postalCode`: `string`; not marked required; validation: none documented

    - `items`: `array<ShippingItemDto>`; not marked required; validation: none documented

      - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `items.weight`: `number (decimal)`; not marked required; validation: format=decimal

      - `items.length`: `number (decimal)`; not marked required; validation: format=decimal

      - `items.width`: `number (decimal)`; not marked required; validation: format=decimal

      - `items.height`: `number (decimal)`; not marked required; validation: format=decimal

    - `currency`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<ShippingRateDto>`

    Fields:

      - `[]carrier`: `string`; not marked required; validation: none documented

      - `[]serviceName`: `string`; not marked required; validation: none documented

      - `[]rate`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]currency`: `string`; not marked required; validation: none documented

      - `[]estimatedDeliveryMin`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]estimatedDeliveryMax`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]isGuaranteed`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `PUT /api/Shipping/{id}/tracking`

- Summary: Shipping - UpdateTracking

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `string`

  Fields: none / not described.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ShippingDetailDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `shippingMethod`: `string`; not marked required; validation: none documented

      - `carrier`: `string`; not marked required; validation: none documented

      - `trackingNumber`: `string`; not marked required; validation: nullable=true

      - `trackingUrl`: `string`; not marked required; validation: nullable=true

      - `status`: `ShippingStatus`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `receivedBy`: `string`; not marked required; validation: nullable=true

      - `shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

        - `shippingAddress.street`: `string`; not marked required; validation: none documented

        - `shippingAddress.city`: `string`; not marked required; validation: none documented

        - `shippingAddress.state`: `string`; not marked required; validation: none documented

        - `shippingAddress.country`: `string`; not marked required; validation: none documented

        - `shippingAddress.postalCode`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactName`: `string`; not marked required; validation: none documented

        - `shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

      - `packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

        - `packages.id`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `packages.packageId`: `string`; not marked required; validation: nullable=true

        - `packages.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

        - `packages.dimensions`: `string`; not marked required; validation: nullable=true

        - `packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

          - `packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

          - `packages.items.productName`: `string`; not marked required; validation: none documented

          - `packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

        - `history.id`: `integer (int32)`; not marked required; validation: format=int32

        - `history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

        - `history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

        - `history.status`: `string`; not marked required; validation: none documented

        - `history.location`: `string`; not marked required; validation: none documented

        - `history.description`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/Shipping/tracking/{trackingNumber}/status`

- Summary: Shipping - GetLatestTrackingStatus

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path trackingNumber`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ShippingHistoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `shippingId`: `integer (int32)`; not marked required; validation: format=int32

      - `timestamp`: `string (date-time)`; not marked required; validation: format=date-time

      - `status`: `string`; not marked required; validation: none documented

      - `location`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/Shipping/tracking/validate`

- Summary: Shipping - ValidateTrackingNumber

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query carrier`: `string`; optional/not marked required; constraints: none documented

  - `query trackingNumber`: `string`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `POST /api/Shipping/{id}/label/generate`

- Summary: Shipping - GenerateShippingLabel

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `string`

    Fields: none / not described.

  - `501` (description not provided); response body not documented.

- Error response shape(s): 501: body not documented.

#### `GET /api/Shipping/{id}/label`

- Summary: Shipping - GetShippingLabel

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/octet-stream`:

    DTO/schema: `string (binary)`

    Fields: none / not described. Constraints: format=binary

  - `501` (description not provided); response body not documented.

- Error response shape(s): 501: body not documented.

#### `POST /api/Shipping/search`

- Summary: Shipping - SearchShipments

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ShippingFilterDto`

  Fields:

    - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `carrier`: `string`; not marked required; validation: nullable=true

    - `statuses`: `array<ShippingStatus>`; not marked required; validation: nullable=true

    - `fromDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `toDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `page`: `integer (int32)`; not marked required; validation: format=int32

    - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SearchResultOfShippingDetailDto`

    Fields:

      - `items`: `array<ShippingDetailDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.poNumber`: `string`; not marked required; validation: none documented

        - `items.shippingMethod`: `string`; not marked required; validation: none documented

        - `items.carrier`: `string`; not marked required; validation: none documented

        - `items.trackingNumber`: `string`; not marked required; validation: nullable=true

        - `items.trackingUrl`: `string`; not marked required; validation: nullable=true

        - `items.status`: `ShippingStatus`; not marked required; validation: none documented

        - `items.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.shippedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `items.estimatedDelivery`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `items.deliveredAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `items.receivedBy`: `string`; not marked required; validation: nullable=true

        - `items.shippingCost`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.shippingAddress`: `ShippingAddressDto`; not marked required; validation: none documented

          - `items.shippingAddress.street`: `string`; not marked required; validation: none documented

          - `items.shippingAddress.city`: `string`; not marked required; validation: none documented

          - `items.shippingAddress.state`: `string`; not marked required; validation: none documented

          - `items.shippingAddress.country`: `string`; not marked required; validation: none documented

          - `items.shippingAddress.postalCode`: `string`; not marked required; validation: none documented

          - `items.shippingAddress.contactName`: `string`; not marked required; validation: none documented

          - `items.shippingAddress.contactPhone`: `string`; not marked required; validation: none documented

        - `items.packages`: `array<ShippingPackageDto>`; not marked required; validation: none documented

          - `items.packages.id`: `integer (int32)`; not marked required; validation: format=int32

          - `items.packages.shippingId`: `integer (int32)`; not marked required; validation: format=int32

          - `items.packages.packageId`: `string`; not marked required; validation: nullable=true

          - `items.packages.trackingNumber`: `string`; not marked required; validation: nullable=true

          - `items.packages.weight`: `number (decimal)`; not marked required; validation: format=decimal

          - `items.packages.dimensions`: `string`; not marked required; validation: nullable=true

          - `items.packages.items`: `array<PackageItemDto>`; not marked required; validation: none documented

            - `items.packages.items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

            - `items.packages.items.productName`: `string`; not marked required; validation: none documented

            - `items.packages.items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.history`: `array<ShippingHistoryDto>`; not marked required; validation: none documented

          - `items.history.id`: `integer (int32)`; not marked required; validation: format=int32

          - `items.history.shippingId`: `integer (int32)`; not marked required; validation: format=int32

          - `items.history.timestamp`: `string (date-time)`; not marked required; validation: format=date-time

          - `items.history.status`: `string`; not marked required; validation: none documented

          - `items.history.location`: `string`; not marked required; validation: none documented

          - `items.history.description`: `string`; not marked required; validation: nullable=true

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

### Invoice (20 operations)

#### `GET /api/Invoice/{id}`

- Summary: Invoice - GetInvoiceById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InvoiceDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `invoiceNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `sellerId`: `integer (int32)`; not marked required; validation: format=int32

      - `sellerName`: `string`; not marked required; validation: none documented

      - `sellerTaxId`: `string`; not marked required; validation: none documented

      - `sellerAddress`: `AddressDto`; not marked required; validation: none documented

        - `sellerAddress.street`: `string`; not marked required; validation: none documented

        - `sellerAddress.city`: `string`; not marked required; validation: none documented

        - `sellerAddress.state`: `string`; not marked required; validation: none documented

        - `sellerAddress.country`: `string`; not marked required; validation: none documented

        - `sellerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerTaxId`: `string`; not marked required; validation: none documented

      - `buyerAddress`: `AddressDto`; not marked required; validation: none documented

        - `buyerAddress.street`: `string`; not marked required; validation: none documented

        - `buyerAddress.city`: `string`; not marked required; validation: none documented

        - `buyerAddress.state`: `string`; not marked required; validation: none documented

        - `buyerAddress.country`: `string`; not marked required; validation: none documented

        - `buyerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `status`: `InvoiceStatus`; not marked required; validation: none documented

      - `currency`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<InvoiceLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.invoiceId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.description`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountPercentage`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxRate`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxRate`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `footer`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `paidAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `sentAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `viewedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Invoice/number/{invoiceNumber}`

- Summary: Invoice - GetInvoiceByNumber

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path invoiceNumber`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InvoiceDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `invoiceNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `sellerId`: `integer (int32)`; not marked required; validation: format=int32

      - `sellerName`: `string`; not marked required; validation: none documented

      - `sellerTaxId`: `string`; not marked required; validation: none documented

      - `sellerAddress`: `AddressDto`; not marked required; validation: none documented

        - `sellerAddress.street`: `string`; not marked required; validation: none documented

        - `sellerAddress.city`: `string`; not marked required; validation: none documented

        - `sellerAddress.state`: `string`; not marked required; validation: none documented

        - `sellerAddress.country`: `string`; not marked required; validation: none documented

        - `sellerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerTaxId`: `string`; not marked required; validation: none documented

      - `buyerAddress`: `AddressDto`; not marked required; validation: none documented

        - `buyerAddress.street`: `string`; not marked required; validation: none documented

        - `buyerAddress.city`: `string`; not marked required; validation: none documented

        - `buyerAddress.state`: `string`; not marked required; validation: none documented

        - `buyerAddress.country`: `string`; not marked required; validation: none documented

        - `buyerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `status`: `InvoiceStatus`; not marked required; validation: none documented

      - `currency`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<InvoiceLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.invoiceId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.description`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountPercentage`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxRate`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxRate`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `footer`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `paidAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `sentAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `viewedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Invoice/order/{orderId}`

- Summary: Invoice - GetInvoiceByOrder

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path orderId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InvoiceDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `invoiceNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `sellerId`: `integer (int32)`; not marked required; validation: format=int32

      - `sellerName`: `string`; not marked required; validation: none documented

      - `sellerTaxId`: `string`; not marked required; validation: none documented

      - `sellerAddress`: `AddressDto`; not marked required; validation: none documented

        - `sellerAddress.street`: `string`; not marked required; validation: none documented

        - `sellerAddress.city`: `string`; not marked required; validation: none documented

        - `sellerAddress.state`: `string`; not marked required; validation: none documented

        - `sellerAddress.country`: `string`; not marked required; validation: none documented

        - `sellerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerTaxId`: `string`; not marked required; validation: none documented

      - `buyerAddress`: `AddressDto`; not marked required; validation: none documented

        - `buyerAddress.street`: `string`; not marked required; validation: none documented

        - `buyerAddress.city`: `string`; not marked required; validation: none documented

        - `buyerAddress.state`: `string`; not marked required; validation: none documented

        - `buyerAddress.country`: `string`; not marked required; validation: none documented

        - `buyerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `status`: `InvoiceStatus`; not marked required; validation: none documented

      - `currency`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<InvoiceLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.invoiceId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.description`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountPercentage`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxRate`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxRate`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `footer`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `paidAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `sentAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `viewedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Invoice/buyer/{buyerId}`

- Summary: Invoice - GetInvoicesByBuyer

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path buyerId`: `integer (int32)`; required; constraints: format=int32

  - `query BuyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query SellerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query PurchaseOrderId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query Statuses`: `array<InvoiceStatus>`; optional/not marked required; constraints: nullable=true

  - `query FromDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query ToDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query DueFromDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query DueToDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query OverdueOnly`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query SortBy`: `string`; optional/not marked required; constraints: nullable=true

  - `query SortDescending`: `boolean`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<InvoiceSummaryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]invoiceNumber`: `string`; not marked required; validation: none documented

      - `[]purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]poNumber`: `string`; not marked required; validation: none documented

      - `[]buyerName`: `string`; not marked required; validation: none documented

      - `[]invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]status`: `InvoiceStatus`; not marked required; validation: none documented

      - `[]totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]isOverdue`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `GET /api/Invoice/seller/{sellerId}`

- Summary: Invoice - GetInvoicesBySeller

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path sellerId`: `integer (int32)`; required; constraints: format=int32

  - `query BuyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query SellerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query PurchaseOrderId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query Statuses`: `array<InvoiceStatus>`; optional/not marked required; constraints: nullable=true

  - `query FromDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query ToDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query DueFromDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query DueToDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query OverdueOnly`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query SortBy`: `string`; optional/not marked required; constraints: nullable=true

  - `query SortDescending`: `boolean`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<InvoiceSummaryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]invoiceNumber`: `string`; not marked required; validation: none documented

      - `[]purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]poNumber`: `string`; not marked required; validation: none documented

      - `[]buyerName`: `string`; not marked required; validation: none documented

      - `[]invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]status`: `InvoiceStatus`; not marked required; validation: none documented

      - `[]totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]isOverdue`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/Invoice`

- Summary: Invoice - CreateInvoice

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateInvoiceDto`

  Fields:

    - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

    - `dueDate`: `string (date-time)`; not marked required; validation: format=date-time

    - `paymentTerms`: `string`; not marked required; validation: nullable=true

    - `notes`: `string`; not marked required; validation: nullable=true

    - `footer`: `string`; not marked required; validation: nullable=true

    - `taxRate`: `number (decimal)`; not marked required; validation: format=decimal

    - `sellerAddress`: `AddressDto`; not marked required; validation: nullable=true

    - `buyerAddress`: `AddressDto`; not marked required; validation: nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `InvoiceDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `invoiceNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `sellerId`: `integer (int32)`; not marked required; validation: format=int32

      - `sellerName`: `string`; not marked required; validation: none documented

      - `sellerTaxId`: `string`; not marked required; validation: none documented

      - `sellerAddress`: `AddressDto`; not marked required; validation: none documented

        - `sellerAddress.street`: `string`; not marked required; validation: none documented

        - `sellerAddress.city`: `string`; not marked required; validation: none documented

        - `sellerAddress.state`: `string`; not marked required; validation: none documented

        - `sellerAddress.country`: `string`; not marked required; validation: none documented

        - `sellerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerTaxId`: `string`; not marked required; validation: none documented

      - `buyerAddress`: `AddressDto`; not marked required; validation: none documented

        - `buyerAddress.street`: `string`; not marked required; validation: none documented

        - `buyerAddress.city`: `string`; not marked required; validation: none documented

        - `buyerAddress.state`: `string`; not marked required; validation: none documented

        - `buyerAddress.country`: `string`; not marked required; validation: none documented

        - `buyerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `status`: `InvoiceStatus`; not marked required; validation: none documented

      - `currency`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<InvoiceLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.invoiceId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.description`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountPercentage`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxRate`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxRate`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `footer`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `paidAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `sentAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `viewedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Invoice/generate-from-order/{orderId}`

- Summary: Invoice - GenerateInvoiceFromOrder

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path orderId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `InvoiceDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `invoiceNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `sellerId`: `integer (int32)`; not marked required; validation: format=int32

      - `sellerName`: `string`; not marked required; validation: none documented

      - `sellerTaxId`: `string`; not marked required; validation: none documented

      - `sellerAddress`: `AddressDto`; not marked required; validation: none documented

        - `sellerAddress.street`: `string`; not marked required; validation: none documented

        - `sellerAddress.city`: `string`; not marked required; validation: none documented

        - `sellerAddress.state`: `string`; not marked required; validation: none documented

        - `sellerAddress.country`: `string`; not marked required; validation: none documented

        - `sellerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerTaxId`: `string`; not marked required; validation: none documented

      - `buyerAddress`: `AddressDto`; not marked required; validation: none documented

        - `buyerAddress.street`: `string`; not marked required; validation: none documented

        - `buyerAddress.city`: `string`; not marked required; validation: none documented

        - `buyerAddress.state`: `string`; not marked required; validation: none documented

        - `buyerAddress.country`: `string`; not marked required; validation: none documented

        - `buyerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `status`: `InvoiceStatus`; not marked required; validation: none documented

      - `currency`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<InvoiceLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.invoiceId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.description`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountPercentage`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxRate`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxRate`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `footer`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `paidAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `sentAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `viewedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `PATCH /api/Invoice/status`

- Summary: Invoice - UpdateInvoiceStatus

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateInvoiceStatusDto`

  Fields:

    - `invoiceId`: `integer (int32)`; not marked required; validation: format=int32

    - `newStatus`: `InvoiceStatus`; not marked required; validation: none documented

    - `reason`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InvoiceDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `invoiceNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `sellerId`: `integer (int32)`; not marked required; validation: format=int32

      - `sellerName`: `string`; not marked required; validation: none documented

      - `sellerTaxId`: `string`; not marked required; validation: none documented

      - `sellerAddress`: `AddressDto`; not marked required; validation: none documented

        - `sellerAddress.street`: `string`; not marked required; validation: none documented

        - `sellerAddress.city`: `string`; not marked required; validation: none documented

        - `sellerAddress.state`: `string`; not marked required; validation: none documented

        - `sellerAddress.country`: `string`; not marked required; validation: none documented

        - `sellerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerTaxId`: `string`; not marked required; validation: none documented

      - `buyerAddress`: `AddressDto`; not marked required; validation: none documented

        - `buyerAddress.street`: `string`; not marked required; validation: none documented

        - `buyerAddress.city`: `string`; not marked required; validation: none documented

        - `buyerAddress.state`: `string`; not marked required; validation: none documented

        - `buyerAddress.country`: `string`; not marked required; validation: none documented

        - `buyerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `status`: `InvoiceStatus`; not marked required; validation: none documented

      - `currency`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<InvoiceLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.invoiceId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.description`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountPercentage`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxRate`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxRate`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `footer`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `paidAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `sentAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `viewedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Invoice/{id}/cancel`

- Summary: Invoice - CancelInvoice

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `string`

  Fields: none / not described.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Invoice/record-payment`

- Summary: Invoice - RecordPayment

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `RecordPaymentDto`

  Fields:

    - `invoiceId`: `integer (int32)`; not marked required; validation: format=int32

    - `amount`: `number (decimal)`; not marked required; validation: format=decimal

    - `paymentDate`: `string (date-time)`; not marked required; validation: format=date-time

    - `paymentMethod`: `string`; not marked required; validation: none documented

    - `transactionId`: `string`; not marked required; validation: nullable=true

    - `notes`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InvoiceDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `invoiceNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `sellerId`: `integer (int32)`; not marked required; validation: format=int32

      - `sellerName`: `string`; not marked required; validation: none documented

      - `sellerTaxId`: `string`; not marked required; validation: none documented

      - `sellerAddress`: `AddressDto`; not marked required; validation: none documented

        - `sellerAddress.street`: `string`; not marked required; validation: none documented

        - `sellerAddress.city`: `string`; not marked required; validation: none documented

        - `sellerAddress.state`: `string`; not marked required; validation: none documented

        - `sellerAddress.country`: `string`; not marked required; validation: none documented

        - `sellerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerTaxId`: `string`; not marked required; validation: none documented

      - `buyerAddress`: `AddressDto`; not marked required; validation: none documented

        - `buyerAddress.street`: `string`; not marked required; validation: none documented

        - `buyerAddress.city`: `string`; not marked required; validation: none documented

        - `buyerAddress.state`: `string`; not marked required; validation: none documented

        - `buyerAddress.country`: `string`; not marked required; validation: none documented

        - `buyerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `status`: `InvoiceStatus`; not marked required; validation: none documented

      - `currency`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<InvoiceLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.invoiceId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.description`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountPercentage`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxRate`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxRate`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `footer`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `paidAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `sentAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `viewedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Invoice/record-bulk-payments`

- Summary: Invoice - RecordBulkPayment

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `array<RecordPaymentDto>`

  Fields:

    - `[]invoiceId`: `integer (int32)`; not marked required; validation: format=int32

    - `[]amount`: `number (decimal)`; not marked required; validation: format=decimal

    - `[]paymentDate`: `string (date-time)`; not marked required; validation: format=date-time

    - `[]paymentMethod`: `string`; not marked required; validation: none documented

    - `[]transactionId`: `string`; not marked required; validation: nullable=true

    - `[]notes`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InvoiceDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `invoiceNumber`: `string`; not marked required; validation: none documented

      - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `poNumber`: `string`; not marked required; validation: none documented

      - `sellerId`: `integer (int32)`; not marked required; validation: format=int32

      - `sellerName`: `string`; not marked required; validation: none documented

      - `sellerTaxId`: `string`; not marked required; validation: none documented

      - `sellerAddress`: `AddressDto`; not marked required; validation: none documented

        - `sellerAddress.street`: `string`; not marked required; validation: none documented

        - `sellerAddress.city`: `string`; not marked required; validation: none documented

        - `sellerAddress.state`: `string`; not marked required; validation: none documented

        - `sellerAddress.country`: `string`; not marked required; validation: none documented

        - `sellerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `buyerId`: `integer (int32)`; not marked required; validation: format=int32

      - `buyerName`: `string`; not marked required; validation: none documented

      - `buyerTaxId`: `string`; not marked required; validation: none documented

      - `buyerAddress`: `AddressDto`; not marked required; validation: none documented

        - `buyerAddress.street`: `string`; not marked required; validation: none documented

        - `buyerAddress.city`: `string`; not marked required; validation: none documented

        - `buyerAddress.state`: `string`; not marked required; validation: none documented

        - `buyerAddress.country`: `string`; not marked required; validation: none documented

        - `buyerAddress.postalCode`: `string`; not marked required; validation: none documented

      - `invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `status`: `InvoiceStatus`; not marked required; validation: none documented

      - `currency`: `string`; not marked required; validation: none documented

      - `lineItems`: `array<InvoiceLineItemDto>`; not marked required; validation: none documented

        - `lineItems.id`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.invoiceId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.productName`: `string`; not marked required; validation: none documented

        - `lineItems.variantName`: `string`; not marked required; validation: none documented

        - `lineItems.description`: `string`; not marked required; validation: none documented

        - `lineItems.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `lineItems.unitPrice`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountPercentage`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxRate`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `lineItems.totalPrice`: `number (decimal)`; not marked required; validation: format=decimal

      - `subtotal`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxRate`: `number (decimal)`; not marked required; validation: format=decimal

      - `taxAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `discountAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `shippingAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `paymentTerms`: `string`; not marked required; validation: nullable=true

      - `notes`: `string`; not marked required; validation: nullable=true

      - `footer`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `paidAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `sentAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `viewedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Invoice/{id}/pdf`

- Summary: Invoice - GenerateInvoicePdf

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/octet-stream`:

    DTO/schema: `string (binary)`

    Fields: none / not described. Constraints: format=binary

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `501` (description not provided); response body not documented.

- Error response shape(s): 404: ProblemDetails; 501: body not documented.

#### `GET /api/Invoice/{id}/html`

- Summary: Invoice - GenerateInvoiceHtml

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `string`

    Fields: none / not described.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Invoice/{id}/excel`

- Summary: Invoice - GenerateInvoiceExcel

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/octet-stream`:

    DTO/schema: `string (binary)`

    Fields: none / not described. Constraints: format=binary

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `501` (description not provided); response body not documented.

- Error response shape(s): 404: ProblemDetails; 501: body not documented.

#### `POST /api/Invoice/{id}/send-email`

- Summary: Invoice - SendInvoiceByEmail

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `SendInvoiceEmailDto`

  Fields:

    - `invoiceId`: `integer (int32)`; not marked required; validation: format=int32

    - `email`: `string`; not marked required; validation: nullable=true

    - `message`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Invoice/{id}/send-reminder`

- Summary: Invoice - SendPaymentReminder

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/Invoice/overdue`

- Summary: Invoice - GetOverdueInvoices

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query sellerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<InvoiceSummaryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]invoiceNumber`: `string`; not marked required; validation: none documented

      - `[]purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]poNumber`: `string`; not marked required; validation: none documented

      - `[]buyerName`: `string`; not marked required; validation: none documented

      - `[]invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]dueDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]status`: `InvoiceStatus`; not marked required; validation: none documented

      - `[]totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]isOverdue`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/Invoice/process-overdue`

- Summary: Invoice - ProcessOverdueInvoices

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `integer (int32)`

    Fields: none / not described. Constraints: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/Invoice/analytics`

- Summary: Invoice - GetInvoiceAnalytics

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query sellerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query buyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InvoiceAnalyticsDto`

    Fields:

      - `totalInvoices`: `integer (int32)`; not marked required; validation: format=int32

      - `totalInvoiced`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalPaid`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalOutstanding`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalOverdue`: `number (decimal)`; not marked required; validation: format=decimal

      - `overdueCount`: `integer (int32)`; not marked required; validation: format=int32

      - `invoicesByStatus`: `object`; not marked required; validation: none documented

      - `monthlyStats`: `array<MonthlyInvoiceStatsDto>`; not marked required; validation: none documented

        - `monthlyStats.month`: `string`; not marked required; validation: none documented

        - `monthlyStats.year`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.invoiceCount`: `integer (int32)`; not marked required; validation: format=int32

        - `monthlyStats.totalValue`: `number (decimal)`; not marked required; validation: format=decimal

        - `monthlyStats.paidValue`: `number (decimal)`; not marked required; validation: format=decimal

        - `monthlyStats.outstandingValue`: `number (decimal)`; not marked required; validation: format=decimal

- Error response shape: no error response is documented for this operation.

#### `POST /api/Invoice/search`

- Summary: Invoice - SearchInvoices

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `InvoiceFilterDto`

  Fields:

    - `buyerId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `sellerId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `statuses`: `array<InvoiceStatus>`; not marked required; validation: nullable=true

    - `fromDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `toDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `dueFromDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `dueToDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `overdueOnly`: `boolean`; not marked required; validation: nullable=true

    - `page`: `integer (int32)`; not marked required; validation: format=int32

    - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

    - `sortBy`: `string`; not marked required; validation: nullable=true

    - `sortDescending`: `boolean`; not marked required; validation: none documented

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SearchResultOfInvoiceSummaryDto`

    Fields:

      - `items`: `array<InvoiceSummaryDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.invoiceNumber`: `string`; not marked required; validation: none documented

        - `items.purchaseOrderId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.poNumber`: `string`; not marked required; validation: none documented

        - `items.buyerName`: `string`; not marked required; validation: none documented

        - `items.invoiceDate`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.dueDate`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.status`: `InvoiceStatus`; not marked required; validation: none documented

        - `items.totalAmount`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.amountPaid`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.balanceDue`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.isOverdue`: `boolean`; not marked required; validation: none documented

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

### Inventory (22 operations)

#### `GET /api/Inventory/{id}`

- Summary: Inventory - GetInventoryById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InventoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `sku`: `string`; not marked required; validation: none documented

      - `locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `locationName`: `string`; not marked required; validation: none documented

      - `city`: `string`; not marked required; validation: nullable=true

      - `address`: `string`; not marked required; validation: nullable=true

      - `quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `isInStock`: `boolean`; not marked required; validation: none documented

      - `status`: `InventoryStatus`; not marked required; validation: none documented

      - `lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

      - `reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isLowStock`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/Inventory/{id}`

- Summary: Inventory - UpdateInventory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateInventoryDto`

  Fields:

    - `quantity`: `integer (int32)`; not marked required; validation: format=int32

    - `reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InventoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `sku`: `string`; not marked required; validation: none documented

      - `locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `locationName`: `string`; not marked required; validation: none documented

      - `city`: `string`; not marked required; validation: nullable=true

      - `address`: `string`; not marked required; validation: nullable=true

      - `quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `isInStock`: `boolean`; not marked required; validation: none documented

      - `status`: `InventoryStatus`; not marked required; validation: none documented

      - `lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

      - `reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isLowStock`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/Inventory/{id}`

- Summary: Inventory - DeleteInventory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/Inventory/variant/{variantId}/location/{locationId}`

- Summary: Inventory - GetInventoryByVariantAndLocation

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path variantId`: `integer (int32)`; required; constraints: format=int32

  - `path locationId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InventoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `sku`: `string`; not marked required; validation: none documented

      - `locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `locationName`: `string`; not marked required; validation: none documented

      - `city`: `string`; not marked required; validation: nullable=true

      - `address`: `string`; not marked required; validation: nullable=true

      - `quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `isInStock`: `boolean`; not marked required; validation: none documented

      - `status`: `InventoryStatus`; not marked required; validation: none documented

      - `lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

      - `reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isLowStock`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Inventory/variant/{variantId}`

- Summary: Inventory - GetInventoryByVariant

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path variantId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<InventoryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]productName`: `string`; not marked required; validation: none documented

      - `[]variantName`: `string`; not marked required; validation: none documented

      - `[]productImageUrl`: `string`; not marked required; validation: nullable=true

      - `[]sku`: `string`; not marked required; validation: none documented

      - `[]locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]locationName`: `string`; not marked required; validation: none documented

      - `[]city`: `string`; not marked required; validation: nullable=true

      - `[]address`: `string`; not marked required; validation: nullable=true

      - `[]quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]isInStock`: `boolean`; not marked required; validation: none documented

      - `[]status`: `InventoryStatus`; not marked required; validation: none documented

      - `[]lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]isLowStock`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `GET /api/Inventory/location/{locationId}`

- Summary: Inventory - GetInventoryByLocation

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path locationId`: `integer (int32)`; required; constraints: format=int32

  - `query ProductVariantId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query LocationId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query SupplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query LowStockOnly`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query OutOfStockOnly`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query SearchTerm`: `string`; optional/not marked required; constraints: nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<InventoryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]productName`: `string`; not marked required; validation: none documented

      - `[]variantName`: `string`; not marked required; validation: none documented

      - `[]productImageUrl`: `string`; not marked required; validation: nullable=true

      - `[]sku`: `string`; not marked required; validation: none documented

      - `[]locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]locationName`: `string`; not marked required; validation: none documented

      - `[]city`: `string`; not marked required; validation: nullable=true

      - `[]address`: `string`; not marked required; validation: nullable=true

      - `[]quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]isInStock`: `boolean`; not marked required; validation: none documented

      - `[]status`: `InventoryStatus`; not marked required; validation: none documented

      - `[]lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]isLowStock`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/Inventory`

- Summary: Inventory - CreateInventory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateInventoryDto`

  Fields:

    - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

    - `locationId`: `integer (int32)`; not marked required; validation: format=int32

    - `quantity`: `integer (int32)`; not marked required; validation: format=int32

    - `reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `InventoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `sku`: `string`; not marked required; validation: none documented

      - `locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `locationName`: `string`; not marked required; validation: none documented

      - `city`: `string`; not marked required; validation: nullable=true

      - `address`: `string`; not marked required; validation: nullable=true

      - `quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `isInStock`: `boolean`; not marked required; validation: none documented

      - `status`: `InventoryStatus`; not marked required; validation: none documented

      - `lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

      - `reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isLowStock`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Inventory/{id}/adjust`

- Summary: Inventory - AdjustStock

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `InventoryAdjustmentDto`

  Fields:

    - `inventoryId`: `integer (int32)`; not marked required; validation: format=int32

    - `adjustmentQuantity`: `integer (int32)`; not marked required; validation: format=int32

    - `reason`: `string`; not marked required; validation: none documented

    - `reference`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InventoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `sku`: `string`; not marked required; validation: none documented

      - `locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `locationName`: `string`; not marked required; validation: none documented

      - `city`: `string`; not marked required; validation: nullable=true

      - `address`: `string`; not marked required; validation: nullable=true

      - `quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `isInStock`: `boolean`; not marked required; validation: none documented

      - `status`: `InventoryStatus`; not marked required; validation: none documented

      - `lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

      - `reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isLowStock`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Inventory/receive`

- Summary: Inventory - ReceiveStock

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query productVariantId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query locationId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query quantity`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query reference`: `string`; optional/not marked required; constraints: nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InventoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `sku`: `string`; not marked required; validation: none documented

      - `locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `locationName`: `string`; not marked required; validation: none documented

      - `city`: `string`; not marked required; validation: nullable=true

      - `address`: `string`; not marked required; validation: nullable=true

      - `quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `isInStock`: `boolean`; not marked required; validation: none documented

      - `status`: `InventoryStatus`; not marked required; validation: none documented

      - `lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

      - `reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isLowStock`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Inventory/ship`

- Summary: Inventory - ShipStock

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query productVariantId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query locationId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query quantity`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query reference`: `string`; optional/not marked required; constraints: nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InventoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `sku`: `string`; not marked required; validation: none documented

      - `locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `locationName`: `string`; not marked required; validation: none documented

      - `city`: `string`; not marked required; validation: nullable=true

      - `address`: `string`; not marked required; validation: nullable=true

      - `quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `isInStock`: `boolean`; not marked required; validation: none documented

      - `status`: `InventoryStatus`; not marked required; validation: none documented

      - `lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

      - `reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `isLowStock`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Inventory/transfer`

- Summary: Inventory - TransferStock

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `InventoryTransferDto`

  Fields:

    - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

    - `fromLocationId`: `integer (int32)`; not marked required; validation: format=int32

    - `toLocationId`: `integer (int32)`; not marked required; validation: format=int32

    - `quantity`: `integer (int32)`; not marked required; validation: format=int32

    - `reason`: `string`; not marked required; validation: nullable=true

    - `expectedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InventoryTransferDto`

    Fields:

      - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `fromLocationId`: `integer (int32)`; not marked required; validation: format=int32

      - `toLocationId`: `integer (int32)`; not marked required; validation: format=int32

      - `quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `reason`: `string`; not marked required; validation: nullable=true

      - `expectedDeliveryDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Inventory/available`

- Summary: Inventory - GetAvailableStock

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query productVariantId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query locationId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `integer (int32)`

    Fields: none / not described. Constraints: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/Inventory/total-available/{productVariantId}`

- Summary: Inventory - GetTotalAvailableStock

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productVariantId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `integer (int32)`

    Fields: none / not described. Constraints: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/Inventory/check-availability`

- Summary: Inventory - HasSufficientStock

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query productVariantId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query locationId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query requiredQuantity`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Inventory/locations-with-stock/{productVariantId}`

- Summary: Inventory - GetLocationsWithStock

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productVariantId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<integer (int32)>`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Inventory/alerts/low-stock`

- Summary: Inventory - GetLowStockAlerts

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query locationId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<LowStockAlertDto>`

    Fields:

      - `[]productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]productName`: `string`; not marked required; validation: none documented

      - `[]variantName`: `string`; not marked required; validation: none documented

      - `[]locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]locationName`: `string`; not marked required; validation: none documented

      - `[]currentStock`: `integer (int32)`; not marked required; validation: format=int32

      - `[]reorderLevel`: `integer (int32)`; not marked required; validation: format=int32

      - `[]recommendedOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]alertGeneratedAt`: `string (date-time)`; not marked required; validation: format=date-time

- Error response shape: no error response is documented for this operation.

#### `GET /api/Inventory/out-of-stock`

- Summary: Inventory - GetOutOfStockItems

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query locationId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<InventoryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]productName`: `string`; not marked required; validation: none documented

      - `[]variantName`: `string`; not marked required; validation: none documented

      - `[]productImageUrl`: `string`; not marked required; validation: nullable=true

      - `[]sku`: `string`; not marked required; validation: none documented

      - `[]locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]locationName`: `string`; not marked required; validation: none documented

      - `[]city`: `string`; not marked required; validation: nullable=true

      - `[]address`: `string`; not marked required; validation: nullable=true

      - `[]quantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]isInStock`: `boolean`; not marked required; validation: none documented

      - `[]status`: `InventoryStatus`; not marked required; validation: none documented

      - `[]lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]isLowStock`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/Inventory/search`

- Summary: Inventory - SearchInventory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `InventoryFilterDto`

  Fields:

    - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `locationId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `lowStockOnly`: `boolean`; not marked required; validation: nullable=true

    - `outOfStockOnly`: `boolean`; not marked required; validation: nullable=true

    - `searchTerm`: `string`; not marked required; validation: nullable=true

    - `page`: `integer (int32)`; not marked required; validation: format=int32

    - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SearchResultOfInventoryDto`

    Fields:

      - `items`: `array<InventoryDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.productName`: `string`; not marked required; validation: none documented

        - `items.variantName`: `string`; not marked required; validation: none documented

        - `items.productImageUrl`: `string`; not marked required; validation: nullable=true

        - `items.sku`: `string`; not marked required; validation: none documented

        - `items.locationId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.locationName`: `string`; not marked required; validation: none documented

        - `items.city`: `string`; not marked required; validation: nullable=true

        - `items.address`: `string`; not marked required; validation: nullable=true

        - `items.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.availableQuantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.isInStock`: `boolean`; not marked required; validation: none documented

        - `items.status`: `InventoryStatus`; not marked required; validation: none documented

        - `items.lastUpdated`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.reorderLevel`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.reorderQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.isLowStock`: `boolean`; not marked required; validation: none documented

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/Inventory/analytics`

- Summary: Inventory - GetInventoryAnalytics

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query locationId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InventoryAnalyticsDto`

    Fields:

      - `totalProducts`: `integer (int32)`; not marked required; validation: format=int32

      - `totalStockValue`: `integer (int32)`; not marked required; validation: format=int32

      - `lowStockCount`: `integer (int32)`; not marked required; validation: format=int32

      - `outOfStockCount`: `integer (int32)`; not marked required; validation: format=int32

      - `stockByLocation`: `object`; not marked required; validation: none documented

      - `recentMovements`: `array<InventoryMovementDto>`; not marked required; validation: none documented

        - `recentMovements.productName`: `string`; not marked required; validation: none documented

        - `recentMovements.transactionType`: `string`; not marked required; validation: none documented

        - `recentMovements.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `recentMovements.date`: `string (date-time)`; not marked required; validation: format=date-time

        - `recentMovements.location`: `string`; not marked required; validation: none documented

      - `topSelling`: `array<TopSellingDto>`; not marked required; validation: none documented

        - `topSelling.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `topSelling.productName`: `string`; not marked required; validation: none documented

        - `topSelling.quantitySold`: `integer (int32)`; not marked required; validation: format=int32

        - `topSelling.revenue`: `number (decimal)`; not marked required; validation: format=decimal

- Error response shape: no error response is documented for this operation.

#### `GET /api/Inventory/summary/{productVariantId}`

- Summary: Inventory - GetInventorySummary

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productVariantId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InventorySummaryDto`

    Fields:

      - `productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `productName`: `string`; not marked required; validation: none documented

      - `variantName`: `string`; not marked required; validation: none documented

      - `totalQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `totalReserved`: `integer (int32)`; not marked required; validation: format=int32

      - `totalAvailable`: `integer (int32)`; not marked required; validation: format=int32

      - `locationCount`: `integer (int32)`; not marked required; validation: format=int32

      - `byLocation`: `array<InventoryByLocationDto>`; not marked required; validation: none documented

        - `byLocation.locationId`: `integer (int32)`; not marked required; validation: format=int32

        - `byLocation.locationName`: `string`; not marked required; validation: none documented

        - `byLocation.quantity`: `integer (int32)`; not marked required; validation: format=int32

        - `byLocation.reserved`: `integer (int32)`; not marked required; validation: format=int32

        - `byLocation.available`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `POST /api/Inventory/count`

- Summary: Inventory - PerformInventoryCount

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `InventoryCountDto`

  Fields:

    - `locationId`: `integer (int32)`; not marked required; validation: format=int32

    - `items`: `array<InventoryCountItemDto>`; not marked required; validation: none documented

      - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

      - `items.systemQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `items.physicalQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `items.variance`: `integer (int32)`; not marked required; validation: format=int32

      - `items.reason`: `string`; not marked required; validation: nullable=true

    - `countDate`: `string (date-time)`; not marked required; validation: format=date-time

    - `countedBy`: `string`; not marked required; validation: none documented

    - `notes`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `InventoryCountDto`

    Fields:

      - `locationId`: `integer (int32)`; not marked required; validation: format=int32

      - `items`: `array<InventoryCountItemDto>`; not marked required; validation: none documented

        - `items.productVariantId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.systemQuantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.physicalQuantity`: `integer (int32)`; not marked required; validation: format=int32

        - `items.variance`: `integer (int32)`; not marked required; validation: format=int32

        - `items.reason`: `string`; not marked required; validation: nullable=true

      - `countDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `countedBy`: `string`; not marked required; validation: none documented

      - `notes`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Inventory/export`

- Summary: Inventory - ExportInventoryReport

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query locationId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `string (byte)`

    Fields: none / not described. Constraints: format=byte

- Error response shape: no error response is documented for this operation.

### Companies (9 operations)

#### `GET /api/Companies`

- Summary: Companies - GetAllCompanies

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<CompanyDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: nullable=true

      - `[]businessType`: `string`; not marked required; validation: nullable=true

      - `[]tin`: `string`; not marked required; validation: none documented

      - `[]businessLicenseNumber`: `string`; not marked required; validation: none documented

      - `[]yearsInBusiness`: `integer (int32)`; not marked required; validation: format=int32

      - `[]website`: `string`; not marked required; validation: nullable=true

      - `[]establishedDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]verificationStatus`: `VerificationStatus`; not marked required; validation: none documented

      - `[]rating`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]totalReviews`: `integer (int32)`; not marked required; validation: format=int32

      - `[]defaultLocationId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]locations`: `array<CompanyLocationDto>`; not marked required; validation: nullable=true

        - `[]locations.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]locations.city`: `string`; not marked required; validation: nullable=true

        - `[]locations.address`: `string`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `POST /api/Companies`

- Summary: Companies - CreateCompany

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateCompanyDto`

  Fields:

    - `name`: `string`; not marked required; validation: none documented

    - `description`: `string`; not marked required; validation: nullable=true

    - `businessType`: `string`; not marked required; validation: nullable=true

    - `tin`: `string`; not marked required; validation: none documented

    - `businessLicenseNumber`: `string`; not marked required; validation: none documented

    - `yearsInBusiness`: `integer (int32)`; not marked required; validation: format=int32

    - `website`: `string`; not marked required; validation: nullable=true

    - `establishedDate`: `string (date-time)`; not marked required; validation: format=date-time

    - `locations`: `array<CreateCompanyLocationDto>`; not marked required; validation: nullable=true

      - `locations.city`: `string`; not marked required; validation: nullable=true

      - `locations.address`: `string`; not marked required; validation: nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `CompanyDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: nullable=true

      - `businessType`: `string`; not marked required; validation: nullable=true

      - `tin`: `string`; not marked required; validation: none documented

      - `businessLicenseNumber`: `string`; not marked required; validation: none documented

      - `yearsInBusiness`: `integer (int32)`; not marked required; validation: format=int32

      - `website`: `string`; not marked required; validation: nullable=true

      - `establishedDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `verificationStatus`: `VerificationStatus`; not marked required; validation: none documented

      - `rating`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalReviews`: `integer (int32)`; not marked required; validation: format=int32

      - `defaultLocationId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `locations`: `array<CompanyLocationDto>`; not marked required; validation: nullable=true

        - `locations.id`: `integer (int32)`; not marked required; validation: format=int32

        - `locations.city`: `string`; not marked required; validation: nullable=true

        - `locations.address`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Companies/{id}`

- Summary: Companies - GetCompanyById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CompanyDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: nullable=true

      - `businessType`: `string`; not marked required; validation: nullable=true

      - `tin`: `string`; not marked required; validation: none documented

      - `businessLicenseNumber`: `string`; not marked required; validation: none documented

      - `yearsInBusiness`: `integer (int32)`; not marked required; validation: format=int32

      - `website`: `string`; not marked required; validation: nullable=true

      - `establishedDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `verificationStatus`: `VerificationStatus`; not marked required; validation: none documented

      - `rating`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalReviews`: `integer (int32)`; not marked required; validation: format=int32

      - `defaultLocationId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `locations`: `array<CompanyLocationDto>`; not marked required; validation: nullable=true

        - `locations.id`: `integer (int32)`; not marked required; validation: format=int32

        - `locations.city`: `string`; not marked required; validation: nullable=true

        - `locations.address`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/Companies/{id}`

- Summary: Companies - UpdateCompany

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateCompanyDto`

  Fields:

    - `name`: `string`; not marked required; validation: none documented

    - `description`: `string`; not marked required; validation: nullable=true

    - `businessType`: `string`; not marked required; validation: nullable=true

    - `website`: `string`; not marked required; validation: nullable=true

    - `locations`: `array<CreateCompanyLocationDto>`; not marked required; validation: nullable=true

      - `locations.city`: `string`; not marked required; validation: nullable=true

      - `locations.address`: `string`; not marked required; validation: nullable=true

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/Companies/{id}`

- Summary: Companies - DeleteCompany

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Companies/tin/{tin}`

- Summary: Companies - GetCompanyByTIN

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path tin`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CompanyDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: nullable=true

      - `businessType`: `string`; not marked required; validation: nullable=true

      - `tin`: `string`; not marked required; validation: none documented

      - `businessLicenseNumber`: `string`; not marked required; validation: none documented

      - `yearsInBusiness`: `integer (int32)`; not marked required; validation: format=int32

      - `website`: `string`; not marked required; validation: nullable=true

      - `establishedDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `verificationStatus`: `VerificationStatus`; not marked required; validation: none documented

      - `rating`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalReviews`: `integer (int32)`; not marked required; validation: format=int32

      - `defaultLocationId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `locations`: `array<CompanyLocationDto>`; not marked required; validation: nullable=true

        - `locations.id`: `integer (int32)`; not marked required; validation: format=int32

        - `locations.city`: `string`; not marked required; validation: nullable=true

        - `locations.address`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Companies/verified`

- Summary: Companies - GetVerifiedCompanies

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<CompanyDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: nullable=true

      - `[]businessType`: `string`; not marked required; validation: nullable=true

      - `[]tin`: `string`; not marked required; validation: none documented

      - `[]businessLicenseNumber`: `string`; not marked required; validation: none documented

      - `[]yearsInBusiness`: `integer (int32)`; not marked required; validation: format=int32

      - `[]website`: `string`; not marked required; validation: nullable=true

      - `[]establishedDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]verificationStatus`: `VerificationStatus`; not marked required; validation: none documented

      - `[]rating`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]totalReviews`: `integer (int32)`; not marked required; validation: format=int32

      - `[]defaultLocationId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]locations`: `array<CompanyLocationDto>`; not marked required; validation: nullable=true

        - `[]locations.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]locations.city`: `string`; not marked required; validation: nullable=true

        - `[]locations.address`: `string`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `POST /api/Companies/{id}/verify`

- Summary: Companies - VerifyCompany

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

  - `query adminUserId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query notes`: `string`; optional/not marked required; constraints: nullable=true

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CompanyDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: nullable=true

      - `businessType`: `string`; not marked required; validation: nullable=true

      - `tin`: `string`; not marked required; validation: none documented

      - `businessLicenseNumber`: `string`; not marked required; validation: none documented

      - `yearsInBusiness`: `integer (int32)`; not marked required; validation: format=int32

      - `website`: `string`; not marked required; validation: nullable=true

      - `establishedDate`: `string (date-time)`; not marked required; validation: format=date-time

      - `verificationStatus`: `VerificationStatus`; not marked required; validation: none documented

      - `rating`: `number (decimal)`; not marked required; validation: format=decimal

      - `totalReviews`: `integer (int32)`; not marked required; validation: format=int32

      - `defaultLocationId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `locations`: `array<CompanyLocationDto>`; not marked required; validation: nullable=true

        - `locations.id`: `integer (int32)`; not marked required; validation: format=int32

        - `locations.city`: `string`; not marked required; validation: nullable=true

        - `locations.address`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Companies/search`

- Summary: Companies - SearchSuppliers

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `SupplierSearchQuery`

  Fields:

    - `keyword`: `string`; not marked required; validation: nullable=true

    - `categoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `city`: `string`; not marked required; validation: nullable=true

    - `minRating`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

    - `verificationStatus`: `VerificationStatus`; not marked required; validation: nullable=true

    - `page`: `integer (int32)`; not marked required; validation: format=int32

    - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SearchResultOfCompanyDto`

    Fields:

      - `items`: `array<CompanyDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.name`: `string`; not marked required; validation: none documented

        - `items.description`: `string`; not marked required; validation: nullable=true

        - `items.businessType`: `string`; not marked required; validation: nullable=true

        - `items.tin`: `string`; not marked required; validation: none documented

        - `items.businessLicenseNumber`: `string`; not marked required; validation: none documented

        - `items.yearsInBusiness`: `integer (int32)`; not marked required; validation: format=int32

        - `items.website`: `string`; not marked required; validation: nullable=true

        - `items.establishedDate`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.verificationStatus`: `VerificationStatus`; not marked required; validation: none documented

        - `items.rating`: `number (decimal)`; not marked required; validation: format=decimal

        - `items.totalReviews`: `integer (int32)`; not marked required; validation: format=int32

        - `items.defaultLocationId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `items.locations`: `array<CompanyLocationDto>`; not marked required; validation: nullable=true

          - `items.locations.id`: `integer (int32)`; not marked required; validation: format=int32

          - `items.locations.city`: `string`; not marked required; validation: nullable=true

          - `items.locations.address`: `string`; not marked required; validation: nullable=true

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

### SupplierVerification (2 operations)

#### `GET /api/SupplierVerification/verify`

- Summary: SupplierVerification - Verify

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query tin`: `string`; optional/not marked required; constraints: none documented

  - `query licenseNo`: `string`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SupplierVerificationResult`

    Fields:

      - `isSuccess`: `boolean`; not marked required; validation: none documented

      - `errorMessage`: `string`; not marked required; validation: nullable=true

      - `tin`: `string`; not marked required; validation: nullable=true

      - `commercialRegistrationNo`: `string`; not marked required; validation: nullable=true

      - `registeredDate`: `string`; not marked required; validation: nullable=true

      - `businessNameEnglish`: `string`; not marked required; validation: nullable=true

      - `businessNameAmharic`: `string`; not marked required; validation: nullable=true

      - `legalCondition`: `string`; not marked required; validation: nullable=true

      - `capital`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `managerName`: `string`; not marked required; validation: nullable=true

      - `managerNameAmharic`: `string`; not marked required; validation: nullable=true

      - `licenseNo`: `string`; not marked required; validation: nullable=true

      - `licenseValidFrom`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `licenseValidTo`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `licenseStatus`: `string`; not marked required; validation: nullable=true

      - `licenseStatusCode`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `renewalDate`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `address`: `string`; not marked required; validation: nullable=true

      - `addressRegion`: `string`; not marked required; validation: nullable=true

      - `addressZone`: `string`; not marked required; validation: nullable=true

      - `addressWoreda`: `string`; not marked required; validation: nullable=true

      - `addressKebele`: `string`; not marked required; validation: nullable=true

      - `addressHouseNo`: `string`; not marked required; validation: nullable=true

      - `phone`: `string`; not marked required; validation: nullable=true

      - `phoneAlternate`: `string`; not marked required; validation: nullable=true

      - `sector`: `string`; not marked required; validation: nullable=true

      - `sectorCode`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `rawHtmlSnippet`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/SupplierVerification/lookup`

- Summary: SupplierVerification - Lookup

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query tin`: `string`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<SupplierLicenseSummary>`

    Fields:

      - `[]licenseNo`: `string`; not marked required; validation: none documented

      - `[]mainGuid`: `string`; not marked required; validation: none documented

      - `[]businessName`: `string`; not marked required; validation: none documented

      - `[]legalStatus`: `string`; not marked required; validation: none documented

      - `[]issuedDate`: `string`; not marked required; validation: none documented

      - `[]expiryDate`: `string`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

### Review (20 operations)

#### `GET /api/Review/{reviewId}`

- Summary: Review - GetReviewById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path reviewId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ReviewDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rating`: `integer (int32)`; not marked required; validation: format=int32

      - `comment`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `isVerifiedPurchase`: `boolean`; not marked required; validation: none documented

      - `isRecommended`: `boolean`; not marked required; validation: none documented

      - `status`: `ReviewStatus`; not marked required; validation: none documented

      - `productId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `productName`: `string`; not marked required; validation: nullable=true

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `supplierName`: `string`; not marked required; validation: nullable=true

      - `reviewerId`: `integer (int32)`; not marked required; validation: format=int32

      - `reviewerName`: `string`; not marked required; validation: none documented

      - `reviewerAvatar`: `string`; not marked required; validation: none documented

      - `helpfulCount`: `integer (int32)`; not marked required; validation: format=int32

      - `replyCount`: `integer (int32)`; not marked required; validation: format=int32

      - `replies`: `array<ReviewReplyDto>`; not marked required; validation: nullable=true

        - `replies.id`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.reviewId`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.userName`: `string`; not marked required; validation: none documented

        - `replies.content`: `string`; not marked required; validation: none documented

        - `replies.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `replies.updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/Review/{reviewId}`

- Summary: Review - UpdateReview

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path reviewId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateReviewDto`

  Fields:

    - `rating`: `integer (int32)`; not marked required; validation: format=int32

    - `comment`: `string`; not marked required; validation: nullable=true

    - `isRecommended`: `boolean`; not marked required; validation: none documented

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ReviewDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rating`: `integer (int32)`; not marked required; validation: format=int32

      - `comment`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `isVerifiedPurchase`: `boolean`; not marked required; validation: none documented

      - `isRecommended`: `boolean`; not marked required; validation: none documented

      - `status`: `ReviewStatus`; not marked required; validation: none documented

      - `productId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `productName`: `string`; not marked required; validation: nullable=true

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `supplierName`: `string`; not marked required; validation: nullable=true

      - `reviewerId`: `integer (int32)`; not marked required; validation: format=int32

      - `reviewerName`: `string`; not marked required; validation: none documented

      - `reviewerAvatar`: `string`; not marked required; validation: none documented

      - `helpfulCount`: `integer (int32)`; not marked required; validation: format=int32

      - `replyCount`: `integer (int32)`; not marked required; validation: format=int32

      - `replies`: `array<ReviewReplyDto>`; not marked required; validation: nullable=true

        - `replies.id`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.reviewId`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.userName`: `string`; not marked required; validation: none documented

        - `replies.content`: `string`; not marked required; validation: none documented

        - `replies.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `replies.updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/Review/{reviewId}`

- Summary: Review - DeleteReview

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path reviewId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/Review/product/{productId}`

- Summary: Review - GetProductReviews

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productId`: `integer (int32)`; required; constraints: format=int32

  - `query ProductId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query SupplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query Rating`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query VerifiedOnly`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query WithPhotosOnly`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query Status`: `ReviewStatus`; optional/not marked required; constraints: nullable=true

  - `query SortBy`: `string`; optional/not marked required; constraints: nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<ReviewDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]rating`: `integer (int32)`; not marked required; validation: format=int32

      - `[]comment`: `string`; not marked required; validation: nullable=true

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]isVerifiedPurchase`: `boolean`; not marked required; validation: none documented

      - `[]isRecommended`: `boolean`; not marked required; validation: none documented

      - `[]status`: `ReviewStatus`; not marked required; validation: none documented

      - `[]productId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]productName`: `string`; not marked required; validation: nullable=true

      - `[]productImageUrl`: `string`; not marked required; validation: nullable=true

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]supplierName`: `string`; not marked required; validation: nullable=true

      - `[]reviewerId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]reviewerName`: `string`; not marked required; validation: none documented

      - `[]reviewerAvatar`: `string`; not marked required; validation: none documented

      - `[]helpfulCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]replyCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]replies`: `array<ReviewReplyDto>`; not marked required; validation: nullable=true

        - `[]replies.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]replies.reviewId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]replies.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]replies.userName`: `string`; not marked required; validation: none documented

        - `[]replies.content`: `string`; not marked required; validation: none documented

        - `[]replies.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `[]replies.updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/Review/product/{productId}/rating`

- Summary: Review - GetProductRating

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `RatingAggregateDto`

    Fields:

      - `averageRating`: `number (double)`; not marked required; validation: format=double

      - `totalReviews`: `integer (int32)`; not marked required; validation: format=int32

      - `ratingDistribution`: `object`; not marked required; validation: none documented

      - `recommendedPercentage`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/Review/supplier/{supplierId}`

- Summary: Review - GetSupplierReviews

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path supplierId`: `integer (int32)`; required; constraints: format=int32

  - `query ProductId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query SupplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query Rating`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query VerifiedOnly`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query WithPhotosOnly`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query Status`: `ReviewStatus`; optional/not marked required; constraints: nullable=true

  - `query SortBy`: `string`; optional/not marked required; constraints: nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<ReviewDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]rating`: `integer (int32)`; not marked required; validation: format=int32

      - `[]comment`: `string`; not marked required; validation: nullable=true

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]isVerifiedPurchase`: `boolean`; not marked required; validation: none documented

      - `[]isRecommended`: `boolean`; not marked required; validation: none documented

      - `[]status`: `ReviewStatus`; not marked required; validation: none documented

      - `[]productId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]productName`: `string`; not marked required; validation: nullable=true

      - `[]productImageUrl`: `string`; not marked required; validation: nullable=true

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]supplierName`: `string`; not marked required; validation: nullable=true

      - `[]reviewerId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]reviewerName`: `string`; not marked required; validation: none documented

      - `[]reviewerAvatar`: `string`; not marked required; validation: none documented

      - `[]helpfulCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]replyCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]replies`: `array<ReviewReplyDto>`; not marked required; validation: nullable=true

        - `[]replies.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]replies.reviewId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]replies.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]replies.userName`: `string`; not marked required; validation: none documented

        - `[]replies.content`: `string`; not marked required; validation: none documented

        - `[]replies.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `[]replies.updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/Review/supplier/{supplierId}/rating`

- Summary: Review - GetSupplierRating

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path supplierId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `RatingAggregateDto`

    Fields:

      - `averageRating`: `number (double)`; not marked required; validation: format=double

      - `totalReviews`: `integer (int32)`; not marked required; validation: format=int32

      - `ratingDistribution`: `object`; not marked required; validation: none documented

      - `recommendedPercentage`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `POST /api/Review`

- Summary: Review - CreateReview

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateReviewDto`

  Fields:

    - `rating`: `integer (int32)`; not marked required; validation: format=int32

    - `comment`: `string`; not marked required; validation: nullable=true

    - `isRecommended`: `boolean`; not marked required; validation: none documented

    - `productId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `reviewerId`: `integer (int32)`; not marked required; validation: format=int32

    - `orderId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `ReviewDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rating`: `integer (int32)`; not marked required; validation: format=int32

      - `comment`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `isVerifiedPurchase`: `boolean`; not marked required; validation: none documented

      - `isRecommended`: `boolean`; not marked required; validation: none documented

      - `status`: `ReviewStatus`; not marked required; validation: none documented

      - `productId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `productName`: `string`; not marked required; validation: nullable=true

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `supplierName`: `string`; not marked required; validation: nullable=true

      - `reviewerId`: `integer (int32)`; not marked required; validation: format=int32

      - `reviewerName`: `string`; not marked required; validation: none documented

      - `reviewerAvatar`: `string`; not marked required; validation: none documented

      - `helpfulCount`: `integer (int32)`; not marked required; validation: format=int32

      - `replyCount`: `integer (int32)`; not marked required; validation: format=int32

      - `replies`: `array<ReviewReplyDto>`; not marked required; validation: nullable=true

        - `replies.id`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.reviewId`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.userName`: `string`; not marked required; validation: none documented

        - `replies.content`: `string`; not marked required; validation: none documented

        - `replies.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `replies.updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Review/{reviewId}/reply`

- Summary: Review - AddReply

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path reviewId`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateReplyDto`

  Fields:

    - `reviewId`: `integer (int32)`; not marked required; validation: format=int32

    - `userId`: `integer (int32)`; not marked required; validation: format=int32

    - `content`: `string`; not marked required; validation: none documented

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `ReviewReplyDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `reviewId`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `userName`: `string`; not marked required; validation: none documented

      - `content`: `string`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `DELETE /api/Review/reply/{replyId}`

- Summary: Review - DeleteReply

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path replyId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Review/{reviewId}/helpful/{userId}`

- Summary: Review - MarkHelpful

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path reviewId`: `integer (int32)`; required; constraints: format=int32

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `DELETE /api/Review/{reviewId}/helpful/{userId}`

- Summary: Review - UnmarkHelpful

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path reviewId`: `integer (int32)`; required; constraints: format=int32

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Review/{reviewId}/helpful/{userId}/check`

- Summary: Review - HasUserMarkedHelpful

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path reviewId`: `integer (int32)`; required; constraints: format=int32

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `POST /api/Review/moderate`

- Summary: Review - ModerateReview

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ModerateReviewDto`

  Fields:

    - `reviewId`: `integer (int32)`; not marked required; validation: format=int32

    - `newStatus`: `ReviewStatus`; not marked required; validation: none documented

    - `moderationNotes`: `string`; not marked required; validation: nullable=true

    - `moderatorId`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ReviewDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `rating`: `integer (int32)`; not marked required; validation: format=int32

      - `comment`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `isVerifiedPurchase`: `boolean`; not marked required; validation: none documented

      - `isRecommended`: `boolean`; not marked required; validation: none documented

      - `status`: `ReviewStatus`; not marked required; validation: none documented

      - `productId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `productName`: `string`; not marked required; validation: nullable=true

      - `productImageUrl`: `string`; not marked required; validation: nullable=true

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `supplierName`: `string`; not marked required; validation: nullable=true

      - `reviewerId`: `integer (int32)`; not marked required; validation: format=int32

      - `reviewerName`: `string`; not marked required; validation: none documented

      - `reviewerAvatar`: `string`; not marked required; validation: none documented

      - `helpfulCount`: `integer (int32)`; not marked required; validation: format=int32

      - `replyCount`: `integer (int32)`; not marked required; validation: format=int32

      - `replies`: `array<ReviewReplyDto>`; not marked required; validation: nullable=true

        - `replies.id`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.reviewId`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `replies.userName`: `string`; not marked required; validation: none documented

        - `replies.content`: `string`; not marked required; validation: none documented

        - `replies.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `replies.updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Review/pending-moderation`

- Summary: Review - GetPendingModeration

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<ReviewDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]rating`: `integer (int32)`; not marked required; validation: format=int32

      - `[]comment`: `string`; not marked required; validation: nullable=true

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]isVerifiedPurchase`: `boolean`; not marked required; validation: none documented

      - `[]isRecommended`: `boolean`; not marked required; validation: none documented

      - `[]status`: `ReviewStatus`; not marked required; validation: none documented

      - `[]productId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]productName`: `string`; not marked required; validation: nullable=true

      - `[]productImageUrl`: `string`; not marked required; validation: nullable=true

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]supplierName`: `string`; not marked required; validation: nullable=true

      - `[]reviewerId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]reviewerName`: `string`; not marked required; validation: none documented

      - `[]reviewerAvatar`: `string`; not marked required; validation: none documented

      - `[]helpfulCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]replyCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]replies`: `array<ReviewReplyDto>`; not marked required; validation: nullable=true

        - `[]replies.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]replies.reviewId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]replies.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]replies.userName`: `string`; not marked required; validation: none documented

        - `[]replies.content`: `string`; not marked required; validation: none documented

        - `[]replies.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `[]replies.updatedAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/Review/can-review/product/{productId}/user/{userId}`

- Summary: Review - CanUserReviewProduct

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productId`: `integer (int32)`; required; constraints: format=int32

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Review/can-review/supplier/{supplierId}/user/{userId}`

- Summary: Review - CanUserReviewSupplier

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path supplierId`: `integer (int32)`; required; constraints: format=int32

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Review/has-reviewed/product/{productId}/user/{userId}`

- Summary: Review - HasUserReviewedProduct

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path productId`: `integer (int32)`; required; constraints: format=int32

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Review/has-reviewed/supplier/{supplierId}/user/{userId}`

- Summary: Review - HasUserReviewedSupplier

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path supplierId`: `integer (int32)`; required; constraints: format=int32

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `POST /api/Review/search`

- Summary: Review - SearchReviews

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ReviewFilterDto`

  Fields:

    - `productId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `supplierId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `rating`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `verifiedOnly`: `boolean`; not marked required; validation: nullable=true

    - `withPhotosOnly`: `boolean`; not marked required; validation: nullable=true

    - `status`: `ReviewStatus`; not marked required; validation: nullable=true

    - `sortBy`: `string`; not marked required; validation: nullable=true

    - `page`: `integer (int32)`; not marked required; validation: format=int32

    - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SearchResultOfReviewSummaryDto`

    Fields:

      - `items`: `array<ReviewSummaryDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.rating`: `integer (int32)`; not marked required; validation: format=int32

        - `items.comment`: `string`; not marked required; validation: nullable=true

        - `items.createdAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.reviewerName`: `string`; not marked required; validation: none documented

        - `items.isVerifiedPurchase`: `boolean`; not marked required; validation: none documented

        - `items.helpfulCount`: `integer (int32)`; not marked required; validation: format=int32

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

### Notification (24 operations)

#### `GET /api/Notification/user/{userId}`

- Summary: Notification - GetUserNotifications

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

  - `query UserId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query UnreadOnly`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query Types`: `array<NotificationType>`; optional/not marked required; constraints: nullable=true

  - `query Priorities`: `array<NotificationPriority>`; optional/not marked required; constraints: nullable=true

  - `query FromDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query ToDate`: `string (date-time)`; optional/not marked required; constraints: format=date-time, nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<NotificationDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]userId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]title`: `string`; not marked required; validation: none documented

      - `[]message`: `string`; not marked required; validation: none documented

      - `[]type`: `NotificationType`; not marked required; validation: none documented

      - `[]priority`: `NotificationPriority`; not marked required; validation: none documented

      - `[]imageUrl`: `string`; not marked required; validation: nullable=true

      - `[]actionUrl`: `string`; not marked required; validation: nullable=true

      - `[]data`: `object`; not marked required; validation: nullable=true

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]readAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]expiresAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]isRead`: `boolean`; not marked required; validation: none documented

      - `[]isExpired`: `boolean`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/Notification/send`

- Summary: Notification - SendNotification

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateNotificationDto`

  Fields:

    - `userId`: `integer (int32)`; not marked required; validation: format=int32

    - `title`: `string`; not marked required; validation: none documented

    - `message`: `string`; not marked required; validation: none documented

    - `type`: `NotificationType`; not marked required; validation: none documented

    - `priority`: `NotificationPriority`; not marked required; validation: none documented

    - `imageUrl`: `string`; not marked required; validation: nullable=true

    - `actionUrl`: `string`; not marked required; validation: nullable=true

    - `data`: `object`; not marked required; validation: nullable=true

    - `expiresAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

    - `sendEmail`: `boolean`; not marked required; validation: none documented

    - `sendSms`: `boolean`; not marked required; validation: none documented

    - `sendPush`: `boolean`; not marked required; validation: none documented

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `NotificationDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `title`: `string`; not marked required; validation: none documented

      - `message`: `string`; not marked required; validation: none documented

      - `type`: `NotificationType`; not marked required; validation: none documented

      - `priority`: `NotificationPriority`; not marked required; validation: none documented

      - `imageUrl`: `string`; not marked required; validation: nullable=true

      - `actionUrl`: `string`; not marked required; validation: nullable=true

      - `data`: `object`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `readAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `expiresAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `isRead`: `boolean`; not marked required; validation: none documented

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Notification/send-bulk`

- Summary: Notification - SendBulkNotification

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `BulkNotificationDto`

  Fields:

    - `userIds`: `array<integer (int32)>`; not marked required; validation: none documented

    - `title`: `string`; not marked required; validation: none documented

    - `message`: `string`; not marked required; validation: none documented

    - `type`: `NotificationType`; not marked required; validation: none documented

    - `priority`: `NotificationPriority`; not marked required; validation: none documented

    - `actionUrl`: `string`; not marked required; validation: nullable=true

    - `data`: `object`; not marked required; validation: nullable=true

    - `sendEmail`: `boolean`; not marked required; validation: none documented

    - `sendSms`: `boolean`; not marked required; validation: none documented

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `array<NotificationDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]userId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]title`: `string`; not marked required; validation: none documented

      - `[]message`: `string`; not marked required; validation: none documented

      - `[]type`: `NotificationType`; not marked required; validation: none documented

      - `[]priority`: `NotificationPriority`; not marked required; validation: none documented

      - `[]imageUrl`: `string`; not marked required; validation: nullable=true

      - `[]actionUrl`: `string`; not marked required; validation: nullable=true

      - `[]data`: `object`; not marked required; validation: nullable=true

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]readAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]expiresAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]isRead`: `boolean`; not marked required; validation: none documented

      - `[]isExpired`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `PUT /api/Notification/{notificationId}/read`

- Summary: Notification - MarkAsRead

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path notificationId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `NotificationDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `title`: `string`; not marked required; validation: none documented

      - `message`: `string`; not marked required; validation: none documented

      - `type`: `NotificationType`; not marked required; validation: none documented

      - `priority`: `NotificationPriority`; not marked required; validation: none documented

      - `imageUrl`: `string`; not marked required; validation: nullable=true

      - `actionUrl`: `string`; not marked required; validation: nullable=true

      - `data`: `object`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `readAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `expiresAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `isRead`: `boolean`; not marked required; validation: none documented

      - `isExpired`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/Notification/mark-all-read/{userId}`

- Summary: Notification - MarkAllAsRead

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `integer (int32)`

    Fields: none / not described. Constraints: format=int32

- Error response shape: no error response is documented for this operation.

#### `DELETE /api/Notification/{notificationId}`

- Summary: Notification - DeleteNotification

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path notificationId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `DELETE /api/Notification/delete-all-read/{userId}`

- Summary: Notification - DeleteAllRead

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `integer (int32)`

    Fields: none / not described. Constraints: format=int32

- Error response shape: no error response is documented for this operation.

#### `POST /api/Notification/email/send`

- Summary: Notification - SendEmail

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `EmailNotificationDto`

  Fields:

    - `to`: `string`; not marked required; validation: none documented

    - `toName`: `string`; not marked required; validation: nullable=true

    - `subject`: `string`; not marked required; validation: none documented

    - `body`: `string`; not marked required; validation: none documented

    - `isHtml`: `boolean`; not marked required; validation: none documented

    - `attachments`: `array<EmailAttachmentDto>`; not marked required; validation: nullable=true

      - `attachments.fileName`: `string`; not marked required; validation: none documented

      - `attachments.content`: `string (byte)`; not marked required; validation: format=byte

      - `attachments.contentType`: `string`; not marked required; validation: none documented

    - `placeholders`: `object`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Notification/email/send-template`

- Summary: Notification - SendEmailTemplate

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `SendTemplateNotificationDto`

  Fields:

    - `userId`: `integer (int32)`; not marked required; validation: format=int32

    - `templateName`: `string`; not marked required; validation: none documented

    - `placeholders`: `object`; not marked required; validation: none documented

    - `userIds`: `array<integer (int32)>`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Notification/sms/send`

- Summary: Notification - SendSms

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `SmsNotificationDto`

  Fields:

    - `phoneNumber`: `string`; not marked required; validation: none documented

    - `message`: `string`; not marked required; validation: none documented

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Notification/sms/send-template`

- Summary: Notification - SendSmsTemplate

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `SendTemplateNotificationDto`

  Fields:

    - `userId`: `integer (int32)`; not marked required; validation: format=int32

    - `templateName`: `string`; not marked required; validation: none documented

    - `placeholders`: `object`; not marked required; validation: none documented

    - `userIds`: `array<integer (int32)>`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Notification/push/send`

- Summary: Notification - SendPushNotification

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `PushNotificationDto`

  Fields:

    - `userId`: `integer (int32)`; not marked required; validation: format=int32

    - `title`: `string`; not marked required; validation: none documented

    - `body`: `string`; not marked required; validation: none documented

    - `icon`: `string`; not marked required; validation: nullable=true

    - `image`: `string`; not marked required; validation: nullable=true

    - `clickAction`: `string`; not marked required; validation: nullable=true

    - `data`: `object`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Notification/push/send-multiple`

- Summary: Notification - SendPushToMultiple

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `PushToMultipleDto`

  Fields:

    - `userIds`: `array<integer (int32)>`; not marked required; validation: none documented

    - `notification`: `PushNotificationDto`; not marked required; validation: none documented

      - `notification.userId`: `integer (int32)`; not marked required; validation: format=int32

      - `notification.title`: `string`; not marked required; validation: none documented

      - `notification.body`: `string`; not marked required; validation: none documented

      - `notification.icon`: `string`; not marked required; validation: nullable=true

      - `notification.image`: `string`; not marked required; validation: nullable=true

      - `notification.clickAction`: `string`; not marked required; validation: nullable=true

      - `notification.data`: `object`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Notification/push/send-template`

- Summary: Notification - SendPushTemplate

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `SendTemplateNotificationDto`

  Fields:

    - `userId`: `integer (int32)`; not marked required; validation: format=int32

    - `templateName`: `string`; not marked required; validation: none documented

    - `placeholders`: `object`; not marked required; validation: none documented

    - `userIds`: `array<integer (int32)>`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Notification/preferences/{userId}`

- Summary: Notification - GetUserPreferences

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `NotificationPreferencesDto`

    Fields:

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `emailEnabled`: `boolean`; not marked required; validation: none documented

      - `smsEnabled`: `boolean`; not marked required; validation: none documented

      - `pushEnabled`: `boolean`; not marked required; validation: none documented

      - `inAppEnabled`: `boolean`; not marked required; validation: none documented

      - `typePreferences`: `object`; not marked required; validation: none documented

      - `emailAddress`: `string`; not marked required; validation: nullable=true

      - `phoneNumber`: `string`; not marked required; validation: nullable=true

      - `pushToken`: `string`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `PUT /api/Notification/preferences/{userId}`

- Summary: Notification - UpdateUserPreferences

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `NotificationPreferencesDto`

  Fields:

    - `userId`: `integer (int32)`; not marked required; validation: format=int32

    - `emailEnabled`: `boolean`; not marked required; validation: none documented

    - `smsEnabled`: `boolean`; not marked required; validation: none documented

    - `pushEnabled`: `boolean`; not marked required; validation: none documented

    - `inAppEnabled`: `boolean`; not marked required; validation: none documented

    - `typePreferences`: `object`; not marked required; validation: none documented

    - `emailAddress`: `string`; not marked required; validation: nullable=true

    - `phoneNumber`: `string`; not marked required; validation: nullable=true

    - `pushToken`: `string`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `NotificationPreferencesDto`

    Fields:

      - `userId`: `integer (int32)`; not marked required; validation: format=int32

      - `emailEnabled`: `boolean`; not marked required; validation: none documented

      - `smsEnabled`: `boolean`; not marked required; validation: none documented

      - `pushEnabled`: `boolean`; not marked required; validation: none documented

      - `inAppEnabled`: `boolean`; not marked required; validation: none documented

      - `typePreferences`: `object`; not marked required; validation: none documented

      - `emailAddress`: `string`; not marked required; validation: nullable=true

      - `phoneNumber`: `string`; not marked required; validation: nullable=true

      - `pushToken`: `string`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Notification/templates`

- Summary: Notification - CreateTemplate

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `NotificationTemplateDto`

  Fields:

    - `id`: `integer (int32)`; not marked required; validation: format=int32

    - `name`: `string`; not marked required; validation: none documented

    - `subject`: `string`; not marked required; validation: none documented

    - `body`: `string`; not marked required; validation: none documented

    - `smsBody`: `string`; not marked required; validation: nullable=true

    - `pushTitle`: `string`; not marked required; validation: nullable=true

    - `pushBody`: `string`; not marked required; validation: nullable=true

    - `type`: `NotificationType`; not marked required; validation: nullable=true

    - `isActive`: `boolean`; not marked required; validation: none documented

    - `defaultPlaceholders`: `object`; not marked required; validation: nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `NotificationTemplateDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `subject`: `string`; not marked required; validation: none documented

      - `body`: `string`; not marked required; validation: none documented

      - `smsBody`: `string`; not marked required; validation: nullable=true

      - `pushTitle`: `string`; not marked required; validation: nullable=true

      - `pushBody`: `string`; not marked required; validation: nullable=true

      - `type`: `NotificationType`; not marked required; validation: nullable=true

      - `isActive`: `boolean`; not marked required; validation: none documented

      - `defaultPlaceholders`: `object`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Notification/templates`

- Summary: Notification - GetAllTemplates

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<NotificationTemplateDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]subject`: `string`; not marked required; validation: none documented

      - `[]body`: `string`; not marked required; validation: none documented

      - `[]smsBody`: `string`; not marked required; validation: nullable=true

      - `[]pushTitle`: `string`; not marked required; validation: nullable=true

      - `[]pushBody`: `string`; not marked required; validation: nullable=true

      - `[]type`: `NotificationType`; not marked required; validation: nullable=true

      - `[]isActive`: `boolean`; not marked required; validation: none documented

      - `[]defaultPlaceholders`: `object`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `PUT /api/Notification/templates`

- Summary: Notification - UpdateTemplate

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `NotificationTemplateDto`

  Fields:

    - `id`: `integer (int32)`; not marked required; validation: format=int32

    - `name`: `string`; not marked required; validation: none documented

    - `subject`: `string`; not marked required; validation: none documented

    - `body`: `string`; not marked required; validation: none documented

    - `smsBody`: `string`; not marked required; validation: nullable=true

    - `pushTitle`: `string`; not marked required; validation: nullable=true

    - `pushBody`: `string`; not marked required; validation: nullable=true

    - `type`: `NotificationType`; not marked required; validation: nullable=true

    - `isActive`: `boolean`; not marked required; validation: none documented

    - `defaultPlaceholders`: `object`; not marked required; validation: nullable=true

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `NotificationTemplateDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `subject`: `string`; not marked required; validation: none documented

      - `body`: `string`; not marked required; validation: none documented

      - `smsBody`: `string`; not marked required; validation: nullable=true

      - `pushTitle`: `string`; not marked required; validation: nullable=true

      - `pushBody`: `string`; not marked required; validation: nullable=true

      - `type`: `NotificationType`; not marked required; validation: nullable=true

      - `isActive`: `boolean`; not marked required; validation: none documented

      - `defaultPlaceholders`: `object`; not marked required; validation: nullable=true

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `GET /api/Notification/templates/by-name/{name}`

- Summary: Notification - GetTemplateByName

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path name`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `NotificationTemplateDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `subject`: `string`; not marked required; validation: none documented

      - `body`: `string`; not marked required; validation: none documented

      - `smsBody`: `string`; not marked required; validation: nullable=true

      - `pushTitle`: `string`; not marked required; validation: nullable=true

      - `pushBody`: `string`; not marked required; validation: nullable=true

      - `type`: `NotificationType`; not marked required; validation: nullable=true

      - `isActive`: `boolean`; not marked required; validation: none documented

      - `defaultPlaceholders`: `object`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `DELETE /api/Notification/templates/{templateId}`

- Summary: Notification - DeleteTemplate

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path templateId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Notification/summary/{userId}`

- Summary: Notification - GetNotificationSummary

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `NotificationSummaryDto`

    Fields:

      - `totalUnread`: `integer (int32)`; not marked required; validation: format=int32

      - `unreadByType`: `object`; not marked required; validation: none documented

      - `latestNotification`: `NotificationDto`; not marked required; validation: nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/Notification/unread/{userId}`

- Summary: Notification - GetUnreadCount

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `integer (int32)`

    Fields: none / not described. Constraints: format=int32

- Error response shape: no error response is documented for this operation.

#### `POST /api/Notification/cleanup`

- Summary: Notification - CleanupExpiredNotifications

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `integer (int32)`

    Fields: none / not described. Constraints: format=int32

- Error response shape: no error response is documented for this operation.

### Users (10 operations)

#### `GET /api/Users`

- Summary: Users - GetAllUsers

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<UserDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]firstName`: `string`; not marked required; validation: none documented

      - `[]lastName`: `string`; not marked required; validation: none documented

      - `[]phoneNumber`: `string`; not marked required; validation: none documented

      - `[]email`: `string`; not marked required; validation: none documented

      - `[]isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `[]isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `[]isBlocked`: `boolean`; not marked required; validation: none documented

      - `[]companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]companyName`: `string`; not marked required; validation: none documented

      - `[]roles`: `array<string>`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `GET /api/Users/{id}`

- Summary: Users - GetUserById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `UserDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `firstName`: `string`; not marked required; validation: none documented

      - `lastName`: `string`; not marked required; validation: none documented

      - `phoneNumber`: `string`; not marked required; validation: none documented

      - `email`: `string`; not marked required; validation: none documented

      - `isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `isBlocked`: `boolean`; not marked required; validation: none documented

      - `companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `companyName`: `string`; not marked required; validation: none documented

      - `roles`: `array<string>`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/Users/{id}`

- Summary: Users - UpdateUser

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UserDto`

  Fields:

    - `id`: `integer (int32)`; not marked required; validation: format=int32

    - `firstName`: `string`; not marked required; validation: none documented

    - `lastName`: `string`; not marked required; validation: none documented

    - `phoneNumber`: `string`; not marked required; validation: none documented

    - `email`: `string`; not marked required; validation: none documented

    - `isEmailVerified`: `boolean`; not marked required; validation: none documented

    - `isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

    - `isBlocked`: `boolean`; not marked required; validation: none documented

    - `companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `companyName`: `string`; not marked required; validation: none documented

    - `roles`: `array<string>`; not marked required; validation: none documented

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `DELETE /api/Users/{id}`

- Summary: Users - DeleteUser

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Users/email/{email}`

- Summary: Users - GetUserByEmail

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path email`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `UserDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `firstName`: `string`; not marked required; validation: none documented

      - `lastName`: `string`; not marked required; validation: none documented

      - `phoneNumber`: `string`; not marked required; validation: none documented

      - `email`: `string`; not marked required; validation: none documented

      - `isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `isBlocked`: `boolean`; not marked required; validation: none documented

      - `companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `companyName`: `string`; not marked required; validation: none documented

      - `roles`: `array<string>`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/Users/register`

- Summary: Users - Register

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateUserDto`

  Fields:

    - `firstName`: `string`; not marked required; validation: none documented

    - `lastName`: `string`; not marked required; validation: none documented

    - `phoneNumber`: `string`; not marked required; validation: none documented

    - `email`: `string`; not marked required; validation: none documented

    - `password`: `string`; not marked required; validation: none documented

    - `companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `role`: `string`; not marked required; validation: nullable=true

    - `roleIds`: `array<integer (int32)>`; not marked required; validation: none documented

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `UserDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `firstName`: `string`; not marked required; validation: none documented

      - `lastName`: `string`; not marked required; validation: none documented

      - `phoneNumber`: `string`; not marked required; validation: none documented

      - `email`: `string`; not marked required; validation: none documented

      - `isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `isBlocked`: `boolean`; not marked required; validation: none documented

      - `companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `companyName`: `string`; not marked required; validation: none documented

      - `roles`: `array<string>`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Users/login`

- Summary: Users - Login

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `LoginDto`

  Fields:

    - `email`: `string`; not marked required; validation: none documented

    - `password`: `string`; not marked required; validation: none documented

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `UserDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `firstName`: `string`; not marked required; validation: none documented

      - `lastName`: `string`; not marked required; validation: none documented

      - `phoneNumber`: `string`; not marked required; validation: none documented

      - `email`: `string`; not marked required; validation: none documented

      - `isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `isBlocked`: `boolean`; not marked required; validation: none documented

      - `companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `companyName`: `string`; not marked required; validation: none documented

      - `roles`: `array<string>`; not marked required; validation: none documented

  - `401` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 401: ProblemDetails.

#### `GET /api/Users/company/{companyId}`

- Summary: Users - GetUsersByCompany

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path companyId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<UserDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]firstName`: `string`; not marked required; validation: none documented

      - `[]lastName`: `string`; not marked required; validation: none documented

      - `[]phoneNumber`: `string`; not marked required; validation: none documented

      - `[]email`: `string`; not marked required; validation: none documented

      - `[]isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `[]isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `[]isBlocked`: `boolean`; not marked required; validation: none documented

      - `[]companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]companyName`: `string`; not marked required; validation: none documented

      - `[]roles`: `array<string>`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/Users/{userId}/roles`

- Summary: Users - AssignRoles

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `array<integer (int32)>`

  Fields: none / not described.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails; 404: ProblemDetails.

#### `POST /api/Users/{userId}/verify-manual`

- Summary: Users - VerifyManual

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/octet-stream`:

    DTO/schema: `string (binary)`

    Fields: none / not described. Constraints: format=binary

- Error response shape: no error response is documented for this operation.

### Admin (32 operations)

#### `GET /api/admin/dashboard`

- Summary: Admin - GetDashboardStats

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `DashboardStatsDto`

    Fields:

      - `totalUsers`: `integer (int32)`; not marked required; validation: format=int32

      - `totalBuyers`: `integer (int32)`; not marked required; validation: format=int32

      - `totalSuppliers`: `integer (int32)`; not marked required; validation: format=int32

      - `totalAdmins`: `integer (int32)`; not marked required; validation: format=int32

      - `totalCompanies`: `integer (int32)`; not marked required; validation: format=int32

      - `totalProducts`: `integer (int32)`; not marked required; validation: format=int32

      - `totalCategories`: `integer (int32)`; not marked required; validation: format=int32

      - `totalOrders`: `integer (int32)`; not marked required; validation: format=int32

      - `totalRFQs`: `integer (int32)`; not marked required; validation: format=int32

      - `totalQuotes`: `integer (int32)`; not marked required; validation: format=int32

      - `blockedUsers`: `integer (int32)`; not marked required; validation: format=int32

      - `newUsersToday`: `integer (int32)`; not marked required; validation: format=int32

      - `newUsersThisWeek`: `integer (int32)`; not marked required; validation: format=int32

      - `newUsersThisMonth`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/users`

- Summary: Admin - GetAllUsers

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<UserDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]firstName`: `string`; not marked required; validation: none documented

      - `[]lastName`: `string`; not marked required; validation: none documented

      - `[]phoneNumber`: `string`; not marked required; validation: none documented

      - `[]email`: `string`; not marked required; validation: none documented

      - `[]isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `[]isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `[]isBlocked`: `boolean`; not marked required; validation: none documented

      - `[]companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]companyName`: `string`; not marked required; validation: none documented

      - `[]roles`: `array<string>`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/users/{id}`

- Summary: Admin - GetUserById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `UserDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `firstName`: `string`; not marked required; validation: none documented

      - `lastName`: `string`; not marked required; validation: none documented

      - `phoneNumber`: `string`; not marked required; validation: none documented

      - `email`: `string`; not marked required; validation: none documented

      - `isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `isBlocked`: `boolean`; not marked required; validation: none documented

      - `companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `companyName`: `string`; not marked required; validation: none documented

      - `roles`: `array<string>`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `DELETE /api/admin/users/{id}`

- Summary: Admin - DeleteUser

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/admin/users/{id}/block`

- Summary: Admin - BlockUser

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/admin/users/{id}/unblock`

- Summary: Admin - UnblockUser

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `PUT /api/admin/users/{id}/roles`

- Summary: Admin - ChangeUserRoles

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `ChangeUserRoleDto`

  Fields:

    - `roles`: `array<string>`; not marked required; validation: none documented

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/admin/users/{id}/reset-password`

- Summary: Admin - AdminResetPassword

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `AdminResetPasswordDto`

  Fields:

    - `newPassword`: `string`; not marked required; validation: none documented

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/admin/users/by-role/{roleName}`

- Summary: Admin - GetUsersByRole

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path roleName`: `string`; required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<UserDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]firstName`: `string`; not marked required; validation: none documented

      - `[]lastName`: `string`; not marked required; validation: none documented

      - `[]phoneNumber`: `string`; not marked required; validation: none documented

      - `[]email`: `string`; not marked required; validation: none documented

      - `[]isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `[]isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `[]isBlocked`: `boolean`; not marked required; validation: none documented

      - `[]companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]companyName`: `string`; not marked required; validation: none documented

      - `[]roles`: `array<string>`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/users/blocked`

- Summary: Admin - GetBlockedUsers

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<UserDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]firstName`: `string`; not marked required; validation: none documented

      - `[]lastName`: `string`; not marked required; validation: none documented

      - `[]phoneNumber`: `string`; not marked required; validation: none documented

      - `[]email`: `string`; not marked required; validation: none documented

      - `[]isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `[]isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `[]isBlocked`: `boolean`; not marked required; validation: none documented

      - `[]companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]companyName`: `string`; not marked required; validation: none documented

      - `[]roles`: `array<string>`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/categories`

- Summary: Admin - GetAllCategories

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<CategoryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: nullable=true

      - `[]icon`: `string`; not marked required; validation: nullable=true

      - `[]parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]parentCategoryName`: `string`; not marked required; validation: nullable=true

      - `[]attributesJson`: `string`; not marked required; validation: nullable=true

      - `[]subCategories`: `array<CategoryDto>`; not marked required; validation: nullable=true

        - Nested reference: `CategoryDto` (already expanded)

      - `[]productCount`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `POST /api/admin/categories`

- Summary: Admin - CreateCategory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateCategoryDto`

  Fields:

    - `name`: `string`; not marked required; validation: none documented

    - `description`: `string`; not marked required; validation: nullable=true

    - `icon`: `string`; not marked required; validation: nullable=true

    - `parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `attributesJson`: `string`; not marked required; validation: nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `CategoryDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: nullable=true

      - `icon`: `string`; not marked required; validation: nullable=true

      - `parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `parentCategoryName`: `string`; not marked required; validation: nullable=true

      - `attributesJson`: `string`; not marked required; validation: nullable=true

      - `subCategories`: `array<CategoryDto>`; not marked required; validation: nullable=true

        - Nested reference: `CategoryDto` (already expanded)

      - `productCount`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/categories/tree`

- Summary: Admin - GetCategoryTree

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `CategoryTreeDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `icon`: `string`; not marked required; validation: nullable=true

      - `children`: `array<CategoryTreeDto>`; not marked required; validation: none documented

        - Nested reference: `CategoryTreeDto` (already expanded)

- Error response shape: no error response is documented for this operation.

#### `PUT /api/admin/categories/{id}`

- Summary: Admin - UpdateCategory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `UpdateCategoryDto`

  Fields:

    - `name`: `string`; not marked required; validation: none documented

    - `description`: `string`; not marked required; validation: nullable=true

    - `icon`: `string`; not marked required; validation: nullable=true

    - `parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `attributesJson`: `string`; not marked required; validation: nullable=true

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `DELETE /api/admin/categories/{id}`

- Summary: Admin - DeleteCategory

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/admin/categories/search`

- Summary: Admin - SearchCategories

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query q`: `string`; optional/not marked required; constraints: none documented

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<CategoryDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: nullable=true

      - `[]icon`: `string`; not marked required; validation: nullable=true

      - `[]parentCategoryId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]parentCategoryName`: `string`; not marked required; validation: nullable=true

      - `[]attributesJson`: `string`; not marked required; validation: nullable=true

      - `[]subCategories`: `array<CategoryDto>`; not marked required; validation: nullable=true

        - Nested reference: `CategoryDto` (already expanded)

      - `[]productCount`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/products`

- Summary: Admin - GetAllProducts

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<ProductDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]name`: `string`; not marked required; validation: none documented

      - `[]description`: `string`; not marked required; validation: none documented

      - `[]specifications`: `string`; not marked required; validation: nullable=true

      - `[]unitOfMeasure`: `string`; not marked required; validation: none documented

      - `[]minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `[]leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

      - `[]isActive`: `boolean`; not marked required; validation: none documented

      - `[]createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]categoryId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]categoryName`: `string`; not marked required; validation: none documented

      - `[]supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]supplierName`: `string`; not marked required; validation: none documented

      - `[]supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `[]variants`: `array<ProductVariantDto>`; not marked required; validation: none documented

        - `[]variants.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]variants.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]variants.productName`: `string`; not marked required; validation: none documented

        - `[]variants.variantName`: `string`; not marked required; validation: none documented

        - `[]variants.specificationsJson`: `string`; not marked required; validation: nullable=true

        - `[]variants.price`: `number (decimal)`; not marked required; validation: format=decimal

        - `[]variants.discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `[]variants.currency`: `string`; not marked required; validation: none documented

        - `[]variants.stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `[]variants.isInStock`: `boolean`; not marked required; validation: none documented

      - `[]images`: `array<ProductImageDto>`; not marked required; validation: none documented

        - `[]images.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]images.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `[]images.imageUrl`: `string`; not marked required; validation: none documented

        - `[]images.isPrimary`: `boolean`; not marked required; validation: none documented

      - `[]minPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `[]maxPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `[]totalStock`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/products/{id}`

- Summary: Admin - GetProductById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `ProductDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `name`: `string`; not marked required; validation: none documented

      - `description`: `string`; not marked required; validation: none documented

      - `specifications`: `string`; not marked required; validation: nullable=true

      - `unitOfMeasure`: `string`; not marked required; validation: none documented

      - `minimumOrderQuantity`: `integer (int32)`; not marked required; validation: format=int32

      - `leadTimeDays`: `integer (int32)`; not marked required; validation: format=int32

      - `isActive`: `boolean`; not marked required; validation: none documented

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `updatedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `categoryId`: `integer (int32)`; not marked required; validation: format=int32

      - `categoryName`: `string`; not marked required; validation: none documented

      - `supplierId`: `integer (int32)`; not marked required; validation: format=int32

      - `supplierName`: `string`; not marked required; validation: none documented

      - `supplierRating`: `number (decimal)`; not marked required; validation: format=decimal

      - `variants`: `array<ProductVariantDto>`; not marked required; validation: none documented

        - `variants.id`: `integer (int32)`; not marked required; validation: format=int32

        - `variants.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `variants.productName`: `string`; not marked required; validation: none documented

        - `variants.variantName`: `string`; not marked required; validation: none documented

        - `variants.specificationsJson`: `string`; not marked required; validation: nullable=true

        - `variants.price`: `number (decimal)`; not marked required; validation: format=decimal

        - `variants.discountedPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

        - `variants.currency`: `string`; not marked required; validation: none documented

        - `variants.stockQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.reservedQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.availableQuantity`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

        - `variants.isInStock`: `boolean`; not marked required; validation: none documented

      - `images`: `array<ProductImageDto>`; not marked required; validation: none documented

        - `images.id`: `integer (int32)`; not marked required; validation: format=int32

        - `images.productId`: `integer (int32)`; not marked required; validation: format=int32

        - `images.imageUrl`: `string`; not marked required; validation: none documented

        - `images.isPrimary`: `boolean`; not marked required; validation: none documented

      - `minPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `maxPrice`: `number (decimal)`; not marked required; validation: format=decimal, nullable=true

      - `totalStock`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `DELETE /api/admin/products/{id}`

- Summary: Admin - DeleteProduct

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/admin/products/{id}/toggle-active`

- Summary: Admin - ToggleProductActive

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `POST /api/admin/products/bulk-delete`

- Summary: Admin - BulkDeleteProducts

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `array<integer (int32)>`

  Fields: none / not described.

- Responses:

  - `204` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/rfqs`

- Summary: Admin - GetAllRFQs

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `DELETE /api/admin/rfqs/{id}`

- Summary: Admin - DeleteRFQ

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/quotes`

- Summary: Admin - GetAllQuotes

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `DELETE /api/admin/quotes/{id}`

- Summary: Admin - DeleteQuote

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/orders`

- Summary: Admin - GetAllOrders

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/orders/{id}`

- Summary: Admin - GetOrderById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided); response body not documented.

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/admin/reviews`

- Summary: Admin - GetAllReviews

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `DELETE /api/admin/reviews/{id}`

- Summary: Admin - DeleteReview

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `GET /api/admin/sellers`

- Summary: Admin - GetAllSellers

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<UserDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]firstName`: `string`; not marked required; validation: none documented

      - `[]lastName`: `string`; not marked required; validation: none documented

      - `[]phoneNumber`: `string`; not marked required; validation: none documented

      - `[]email`: `string`; not marked required; validation: none documented

      - `[]isEmailVerified`: `boolean`; not marked required; validation: none documented

      - `[]isPhoneNumberVerified`: `boolean`; not marked required; validation: none documented

      - `[]isBlocked`: `boolean`; not marked required; validation: none documented

      - `[]companyId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `[]companyName`: `string`; not marked required; validation: none documented

      - `[]roles`: `array<string>`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/admin/sellers/{id}/suspend`

- Summary: Admin - SuspendSeller

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `POST /api/admin/sellers/{id}/reinstate`

- Summary: Admin - ReinstateSeller

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path id`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

### Message (15 operations)

#### `GET /api/Message/thread/{threadId}`

- Summary: Message - GetThreadById

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path threadId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `MessageThreadDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `title`: `string`; not marked required; validation: nullable=true

      - `threadType`: `ThreadType`; not marked required; validation: nullable=true

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `rfqNumber`: `string`; not marked required; validation: nullable=true

      - `orderId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `poNumber`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `lastMessageAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `participants`: `array<MessageParticipantDto>`; not marked required; validation: none documented

        - `participants.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `participants.userName`: `string`; not marked required; validation: none documented

        - `participants.userAvatar`: `string`; not marked required; validation: none documented

        - `participants.role`: `string`; not marked required; validation: none documented

        - `participants.joinedAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `participants.lastReadAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `lastMessage`: `MessageDto`; not marked required; validation: nullable=true

      - `unreadCount`: `integer (int32)`; not marked required; validation: format=int32

      - `isArchived`: `boolean`; not marked required; validation: none documented

  - `404` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 404: ProblemDetails.

#### `GET /api/Message/threads/user/{userId}`

- Summary: Message - GetUserThreads

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

  - `query UserId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query RFQId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query OrderId`: `integer (int32)`; optional/not marked required; constraints: format=int32, nullable=true

  - `query ThreadType`: `ThreadType`; optional/not marked required; constraints: nullable=true

  - `query UnreadOnly`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query IncludeArchived`: `boolean`; optional/not marked required; constraints: nullable=true

  - `query Page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query PageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<MessageSummaryDto>`

    Fields:

      - `[]threadId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]threadTitle`: `string`; not marked required; validation: none documented

      - `[]lastMessage`: `string`; not marked required; validation: none documented

      - `[]lastMessageAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]lastSenderName`: `string`; not marked required; validation: none documented

      - `[]unreadCount`: `integer (int32)`; not marked required; validation: format=int32

      - `[]participantAvatars`: `array<string>`; not marked required; validation: none documented

- Error response shape: no error response is documented for this operation.

#### `POST /api/Message/thread`

- Summary: Message - CreateThread

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `CreateThreadDto`

  Fields:

    - `title`: `string`; not marked required; validation: nullable=true

    - `threadType`: `ThreadType`; not marked required; validation: nullable=true

    - `rfqId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `orderId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

    - `participantIds`: `array<integer (int32)>`; not marked required; validation: none documented

    - `initialMessage`: `string`; not marked required; validation: nullable=true

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `MessageThreadDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `title`: `string`; not marked required; validation: nullable=true

      - `threadType`: `ThreadType`; not marked required; validation: nullable=true

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `rfqNumber`: `string`; not marked required; validation: nullable=true

      - `orderId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `poNumber`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `lastMessageAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `participants`: `array<MessageParticipantDto>`; not marked required; validation: none documented

        - `participants.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `participants.userName`: `string`; not marked required; validation: none documented

        - `participants.userAvatar`: `string`; not marked required; validation: none documented

        - `participants.role`: `string`; not marked required; validation: none documented

        - `participants.joinedAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `participants.lastReadAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `lastMessage`: `MessageDto`; not marked required; validation: nullable=true

      - `unreadCount`: `integer (int32)`; not marked required; validation: format=int32

      - `isArchived`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Message/thread/rfq`

- Summary: Message - CreateRFQThread

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query rfqId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query buyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query supplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `MessageThreadDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `title`: `string`; not marked required; validation: nullable=true

      - `threadType`: `ThreadType`; not marked required; validation: nullable=true

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `rfqNumber`: `string`; not marked required; validation: nullable=true

      - `orderId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `poNumber`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `lastMessageAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `participants`: `array<MessageParticipantDto>`; not marked required; validation: none documented

        - `participants.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `participants.userName`: `string`; not marked required; validation: none documented

        - `participants.userAvatar`: `string`; not marked required; validation: none documented

        - `participants.role`: `string`; not marked required; validation: none documented

        - `participants.joinedAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `participants.lastReadAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `lastMessage`: `MessageDto`; not marked required; validation: nullable=true

      - `unreadCount`: `integer (int32)`; not marked required; validation: format=int32

      - `isArchived`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Message/thread/order`

- Summary: Message - CreateOrderThread

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `query orderId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query buyerId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query supplierId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `201` (description not provided), `application/json`:

    DTO/schema: `MessageThreadDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `title`: `string`; not marked required; validation: nullable=true

      - `threadType`: `ThreadType`; not marked required; validation: nullable=true

      - `rfqId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `rfqNumber`: `string`; not marked required; validation: nullable=true

      - `orderId`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `poNumber`: `string`; not marked required; validation: nullable=true

      - `createdAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `lastMessageAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `participants`: `array<MessageParticipantDto>`; not marked required; validation: none documented

        - `participants.userId`: `integer (int32)`; not marked required; validation: format=int32

        - `participants.userName`: `string`; not marked required; validation: none documented

        - `participants.userAvatar`: `string`; not marked required; validation: none documented

        - `participants.role`: `string`; not marked required; validation: none documented

        - `participants.joinedAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `participants.lastReadAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `lastMessage`: `MessageDto`; not marked required; validation: nullable=true

      - `unreadCount`: `integer (int32)`; not marked required; validation: format=int32

      - `isArchived`: `boolean`; not marked required; validation: none documented

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `PATCH /api/Message/thread/{threadId}/archive`

- Summary: Message - ArchiveThread

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path threadId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `PATCH /api/Message/thread/{threadId}/unarchive`

- Summary: Message - UnarchiveThread

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path threadId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Message/thread/{threadId}/messages`

- Summary: Message - GetThreadMessages

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path threadId`: `integer (int32)`; required; constraints: format=int32

  - `query userId`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query pageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `array<MessageDto>`

    Fields:

      - `[]id`: `integer (int32)`; not marked required; validation: format=int32

      - `[]threadId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]senderId`: `integer (int32)`; not marked required; validation: format=int32

      - `[]senderName`: `string`; not marked required; validation: none documented

      - `[]senderAvatar`: `string`; not marked required; validation: none documented

      - `[]content`: `string`; not marked required; validation: none documented

      - `[]sentAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `[]isRead`: `boolean`; not marked required; validation: none documented

      - `[]readAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `[]attachments`: `array<MessageAttachmentDto>`; not marked required; validation: none documented

        - `[]attachments.id`: `integer (int32)`; not marked required; validation: format=int32

        - `[]attachments.fileName`: `string`; not marked required; validation: none documented

        - `[]attachments.fileUrl`: `string`; not marked required; validation: none documented

        - `[]attachments.fileSize`: `integer (int64)`; not marked required; validation: format=int64

        - `[]attachments.contentType`: `string`; not marked required; validation: none documented

        - `[]attachments.uploadedAt`: `string (date-time)`; not marked required; validation: format=date-time

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Message/send`

- Summary: Message - SendMessage

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `SendMessageDto`

  Fields:

    - `threadId`: `integer (int32)`; not marked required; validation: format=int32

    - `senderId`: `integer (int32)`; not marked required; validation: format=int32

    - `content`: `string`; not marked required; validation: none documented

    - `attachments`: `array<MessageAttachmentDto>`; not marked required; validation: nullable=true

      - `attachments.id`: `integer (int32)`; not marked required; validation: format=int32

      - `attachments.fileName`: `string`; not marked required; validation: none documented

      - `attachments.fileUrl`: `string`; not marked required; validation: none documented

      - `attachments.fileSize`: `integer (int64)`; not marked required; validation: format=int64

      - `attachments.contentType`: `string`; not marked required; validation: none documented

      - `attachments.uploadedAt`: `string (date-time)`; not marked required; validation: format=date-time

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `MessageDto`

    Fields:

      - `id`: `integer (int32)`; not marked required; validation: format=int32

      - `threadId`: `integer (int32)`; not marked required; validation: format=int32

      - `senderId`: `integer (int32)`; not marked required; validation: format=int32

      - `senderName`: `string`; not marked required; validation: none documented

      - `senderAvatar`: `string`; not marked required; validation: none documented

      - `content`: `string`; not marked required; validation: none documented

      - `sentAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `isRead`: `boolean`; not marked required; validation: none documented

      - `readAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

      - `attachments`: `array<MessageAttachmentDto>`; not marked required; validation: none documented

        - `attachments.id`: `integer (int32)`; not marked required; validation: format=int32

        - `attachments.fileName`: `string`; not marked required; validation: none documented

        - `attachments.fileUrl`: `string`; not marked required; validation: none documented

        - `attachments.fileSize`: `integer (int64)`; not marked required; validation: format=int64

        - `attachments.contentType`: `string`; not marked required; validation: none documented

        - `attachments.uploadedAt`: `string (date-time)`; not marked required; validation: format=date-time

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `POST /api/Message/mark-read`

- Summary: Message - MarkAsRead

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters: none documented.

- Request body: required.

  - Media type: `application/json`.

  DTO/schema: `MarkAsReadDto`

  Fields:

    - `threadId`: `integer (int32)`; not marked required; validation: format=int32

    - `userId`: `integer (int32)`; not marked required; validation: format=int32

    - `messageIds`: `array<integer (int32)>`; not marked required; validation: nullable=true

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Message/unread/{userId}`

- Summary: Message - GetUnreadCount

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `integer (int32)`

    Fields: none / not described. Constraints: format=int32

- Error response shape: no error response is documented for this operation.

#### `POST /api/Message/thread/{threadId}/participant/{userId}`

- Summary: Message - AddParticipant

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path threadId`: `integer (int32)`; required; constraints: format=int32

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `DELETE /api/Message/thread/{threadId}/participant/{userId}`

- Summary: Message - RemoveParticipant

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path threadId`: `integer (int32)`; required; constraints: format=int32

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `204` (description not provided); response body not documented.

  - `400` (description not provided), `application/json`:

    DTO/schema: `ProblemDetails`

    Fields:

      - `type`: `string`; not marked required; validation: nullable=true

      - `title`: `string`; not marked required; validation: nullable=true

      - `status`: `integer (int32)`; not marked required; validation: format=int32, nullable=true

      - `detail`: `string`; not marked required; validation: nullable=true

      - `instance`: `string`; not marked required; validation: nullable=true

- Error response shape(s): 400: ProblemDetails.

#### `GET /api/Message/thread/{threadId}/is-participant/{userId}`

- Summary: Message - IsParticipant

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path threadId`: `integer (int32)`; required; constraints: format=int32

  - `path userId`: `integer (int32)`; required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `boolean`

    Fields: none / not described.

- Error response shape: no error response is documented for this operation.

#### `GET /api/Message/search/{userId}`

- Summary: Message - SearchMessages

- Auth/roles: security requirement not specified; authorization attributes/roles cannot be inferred.

- Route/query/header parameters:

  - `path userId`: `integer (int32)`; required; constraints: format=int32

  - `query searchTerm`: `string`; optional/not marked required; constraints: none documented

  - `query page`: `integer (int32)`; optional/not marked required; constraints: format=int32

  - `query pageSize`: `integer (int32)`; optional/not marked required; constraints: format=int32

- Request body: none documented.

- Responses:

  - `200` (description not provided), `application/json`:

    DTO/schema: `SearchResultOfMessageDto`

    Fields:

      - `items`: `array<MessageDto>`; not marked required; validation: none documented

        - `items.id`: `integer (int32)`; not marked required; validation: format=int32

        - `items.threadId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.senderId`: `integer (int32)`; not marked required; validation: format=int32

        - `items.senderName`: `string`; not marked required; validation: none documented

        - `items.senderAvatar`: `string`; not marked required; validation: none documented

        - `items.content`: `string`; not marked required; validation: none documented

        - `items.sentAt`: `string (date-time)`; not marked required; validation: format=date-time

        - `items.isRead`: `boolean`; not marked required; validation: none documented

        - `items.readAt`: `string (date-time)`; not marked required; validation: format=date-time, nullable=true

        - `items.attachments`: `array<MessageAttachmentDto>`; not marked required; validation: none documented

          - `items.attachments.id`: `integer (int32)`; not marked required; validation: format=int32

          - `items.attachments.fileName`: `string`; not marked required; validation: none documented

          - `items.attachments.fileUrl`: `string`; not marked required; validation: none documented

          - `items.attachments.fileSize`: `integer (int64)`; not marked required; validation: format=int64

          - `items.attachments.contentType`: `string`; not marked required; validation: none documented

          - `items.attachments.uploadedAt`: `string (date-time)`; not marked required; validation: format=date-time

      - `totalCount`: `integer (int32)`; not marked required; validation: format=int32

      - `page`: `integer (int32)`; not marked required; validation: format=int32

      - `pageSize`: `integer (int32)`; not marked required; validation: format=int32

- Error response shape: no error response is documented for this operation.

### Requested enum values and serialization

The OpenAPI document describes these enum schemas as `integer` with numeric values. It does not expose symbolic member names, so only the exact numeric values declared by the spec can be stated:

| Enum | OpenAPI numeric values | Serialization described |
| --- | --- | --- |
| `RFQStatus` | `[1, 2, 3, 4, 5, 6, 7, 8, 9]` | number (`integer`) |
| `QuoteStatus` | `[1, 2, 3, 4, 5, 6, 7, 8]` | number (`integer`) |
| `POStatus` | `[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 11, 12]` | number (`integer`); the spec repeats `11` |
| `PaymentStatus` | `[1, 2, 3, 4, 5, 6, 7]` | number (`integer`) |
| `PayMethod` | `[1, 2, 3, 4, 5, 6]` | number (`integer`) |
| `ShippingStatus` | `[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]` | number (`integer`) |
| `DeliveryStatus` | `[1, 2, 3]` | number (`integer`) |
| `InvoiceStatus` | `[1, 2, 3, 4, 5, 6, 7, 8]` | number (`integer`) |
| `InventoryStatus` | `[1, 2, 3, 4]` | number (`integer`) |
| `ReviewStatus` | `[1, 2, 3, 4]` | number (`integer`) |
| `VerificationStatus` | `[0, 1, 2, 3, 4, 5, 6]` | number (`integer`) |
| `NotificationType` | `[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11]` | number (`integer`) |
| `NotificationPriority` | `[1, 2, 3, 4]` | number (`integer`) |
| `ThreadType` | `[1, 2, 3]` | number (`integer`) |
| `RoleType` | NOT FOUND in OpenAPI | NOT FOUND |
| `SearchSortOrder` | NOT FOUND in OpenAPI | NOT FOUND |
| `DocumentType` | NOT FOUND in OpenAPI | NOT FOUND |

## SECTION 6: Real sample responses

**API NOT RUNNING.** The local Swagger probes at the ASP.NET launch-profile ports timed out, and no valid development account could be used. No live sample responses or error bodies could be obtained.

Not available from a live API:

- Products list (first two items)
- Product detail
- Categories
- Cart
- RFQ list
- Quotes list
- Purchase orders list
- Invoices list
- Notifications list
- Exact validation-error JSON
- Exact 404/403 JSON

No sample JSON has been invented. The frontend type shapes in Section 4 are expectations only, not real responses.

## SECTION 7: Repo state

- Current Git branch: `master`
- Uncommitted changes (file names only):
  - `amrachnet.web.application.client/PROJECT_OVERVIEW.md` (untracked report file)
- TODO/FIXME comments in `src/`: none found.
- Automated test script/files: no `test` script in `package.json`; no application test files under `src/` were found.

### npm run build - first 20 output lines summarized

```text
> vite_react_shadcn_ts@0.0.0 build
> vite build
vite v5.4.21 building for production...
transforming...
Browserslist data is 12 months old.
✓ 1836 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                       2.07 kB │ gzip:   0.88 kB
dist/assets/LOGOCLEAN-BRlGE66g.png  183.43 kB
dist/assets/index-CZKvuaxg.css       69.29 kB │ gzip:  12.00 kB
dist/assets/index-kdORGJbh.js       641.20 kB │ gzip: 196.65 kB
(!) Some chunks are larger than 500 kB after minification.
Build completed successfully.
Exit code: 0
```

### npm run lint - first 20 output lines summarized

```text
> vite_react_shadcn_ts@0.0.0 lint
> eslint .

SupplierVerification.tsx:19:34  error  Unexpected any
SupplierVerification.tsx:34:20  error  Unexpected any
SupplierVerification.tsx:61:39  error  Unexpected any

badge.tsx:29:17             warning  Fast Refresh only works when a file only exports components
button.tsx:58:18            warning  Fast Refresh only works when a file only exports components
form.tsx:129:10             warning  Fast Refresh only works when a file only exports components
navigation-menu.tsx         warning  Fast Refresh only works when a file only exports components

Lint did not pass; exit code: 1.
```

## NOT FOUND checklist

- [ ] `.env.example` file
- [ ] Actual login and `/api/Auth/me` response samples from the backend
- [ ] JWT claim names for user ID and roles
- [ ] Reachable Swagger/OpenAPI JSON and an attached OpenAPI file
- [ ] Auth controller contract, including refresh-token, logout endpoint, change/forgot/reset password, and email-verification routes
- [ ] Product, Category, Supplier, Cart, RFQ, Quotes, PurchaseOrder, Payment, Shipping, Invoice, Inventory, Companies, SupplierVerification, Review, Notification, Users, Admin, and Message backend controller contracts
- [ ] Backend request DTO validation rules, response DTOs, paging/filter/sort parameters, status codes, and error-response schema for those controllers
- [ ] Definitions, values, and serialization behavior for RFQStatus, QuoteStatus, POStatus, PaymentStatus, PayMethod, ShippingStatus, DeliveryStatus, InvoiceStatus, InventoryStatus, ReviewStatus, VerificationStatus, NotificationType, NotificationPriority, ThreadType, RoleType, SearchSortOrder, and DocumentType
- [ ] Live sample responses for products, product detail, categories, cart, RFQs, quotes, purchase orders, invoices, and notifications
- [ ] Live validation-error and 404/403 response JSON
