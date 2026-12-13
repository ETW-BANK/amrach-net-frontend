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

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  useEffect(() => {
    const handleVerify = async () => {
      if (!tokenStore.get()) {
        setUser(null);
        return;
      }
      try {
        // Re-verify token validity before logging out
        const me = await authService.me();
        setUser(me); // Refresh user, stay logged in
      } catch {
        // Token is truly invalid
        tokenStore.clear();
        setUser(null);
      }
    };

    window.addEventListener("auth:verify", handleVerify);
    return () => window.removeEventListener("auth:verify", handleVerify);
  }, []);

  // NEW: hard logout when the refresh interceptor gives up.
  // Fired by apiClient.ts after a failed refresh-token exchange.
  useEffect(() => {
    const handleLogout = () => {
      tokenStore.clear();
      setUser(null);
    };

    window.addEventListener("auth:logout", handleLogout);
    return () => window.removeEventListener("auth:logout", handleLogout);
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