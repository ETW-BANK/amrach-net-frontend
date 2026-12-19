import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  LogOut, Store, Package, Settings, User as UserIcon, FileText, ShoppingBag,
} from "lucide-react";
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
              <FileText className="h-4 w-4" /> RFQs
            </div>
            <p className="text-sm">
              {isSupplier
                ? "Browse open RFQs and submit quotes."
                : "Create and manage requests for quotation."}
            </p>
            <Link to="/rfq">
              <Button variant="outline" size="sm">View RFQs →</Button>
            </Link>
          </Card>

          <Card className="p-6 space-y-2">
            <div className="flex items-center gap-2 text-muted-foreground">
              <ShoppingBag className="h-4 w-4" /> Purchase Orders
            </div>
            <p className="text-sm">Track your purchase orders.</p>
            <Link to="/purchase-orders">
              <Button variant="outline" size="sm">View Purchase Orders →</Button>
            </Link>
          </Card>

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