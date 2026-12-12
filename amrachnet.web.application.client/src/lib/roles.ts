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