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