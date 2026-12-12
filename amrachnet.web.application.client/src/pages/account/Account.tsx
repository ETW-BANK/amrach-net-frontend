import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { LogOut, Store, User as UserIcon, Package } from "lucide-react";

export default function Account() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  const displayName =
    [user?.firstName, user?.lastName].filter(Boolean).join(" ") || user?.email || "User";

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link to="/" className="font-semibold text-lg">AmrachNet</Link>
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

        <div className="grid gap-4 md:grid-cols-3">
          <Card className="p-6 space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <UserIcon className="h-4 w-4" /> Profile
            </div>
            <div className="text-sm">Manage your details and password.</div>
          </Card>
          <Card className="p-6 space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Package className="h-4 w-4" /> Orders
            </div>
            <div className="text-sm">Track purchases and RFQs.</div>
          </Card>
          <Card className="p-6 space-y-1">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Store className="h-4 w-4" /> Browsing
            </div>
            <div className="text-sm">
              <Link to="/" className="underline">Browse the marketplace →</Link>
            </div>
          </Card>
        </div>

        {user?.companyName && (
          <p className="text-sm text-muted-foreground">
            Company: <span className="font-medium text-foreground">{user.companyName}</span>
          </p>
        )}
      </main>
    </div>
  );
}