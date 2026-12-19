import { NavLink, Outlet, useNavigate, Link } from "react-router-dom";
import {
  LayoutDashboard, Users, BarChart3, Settings, LogOut, ArrowLeft, ShieldCheck, FolderTree,
} from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { BrandLogo } from "@/components/layout/BrandLogo";


const items = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/dashboard/users", label: "Users", icon: Users },
  { to: "/dashboard/supplier-verification", label: "Verify Suppliers", icon: ShieldCheck },
  { to: "/dashboard/categories", label: "Categories", icon: FolderTree },  // ← NEW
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