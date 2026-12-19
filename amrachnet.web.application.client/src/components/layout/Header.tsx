import { useState, FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  Search,
  ShoppingCart,
  User,
  ChevronDown,
  Menu,
  Globe,
  X,
  LayoutDashboard,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/context/AuthContext";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { productService } from "@/api/productService";
import { hasRole } from "@/lib/roles";
import { useCartSummary } from "@/hooks/useCart";
import type { Category } from "@/types/product";

export const Header = () => {
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useAuth();
  const { data: cartSummary } = useCartSummary(user?.id);
  const cartCount = cartSummary?.itemCount ?? 0;

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: () => productService.listCategories(),
    staleTime: 5 * 60_000,
  });

  const isAdmin = hasRole(user, "Admin");
  const accountRoute = isAdmin ? "/dashboard" : "/account";

  // Root categories only (for dropdown + mobile drawer)
  const rootCategories = (categories ?? []).filter(
    (c) => c.parentCategoryId == null
  );

  const handleAuthClick = () => {
    if (isAuthenticated) {
      navigate(accountRoute);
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

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set("search", searchQuery.trim());
    if (selectedCategory) params.set("category", String(selectedCategory.id));
    navigate(`/products${params.toString() ? `?${params.toString()}` : ""}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-card shadow-card">
      {/* Top Bar */}
      <div className="border-b border-border hidden md:block">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-10 text-sm">
            <div className="flex items-center gap-6">
              <Link
                to="/products"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Browse Products
              </Link>
              <Link
                to="/signup/supplier"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Become a Supplier
              </Link>
              <Link
                to="/rfq"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                RFQs
              </Link>
              <Link
                to="/purchase-orders"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Purchase Orders
              </Link>
              <Link
                to="/"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Help
              </Link>
            </div>
            <div className="flex items-center gap-4">
              <button className="flex items-center gap-1 text-muted-foreground hover:text-primary transition-colors">
                <Globe className="h-4 w-4" />
                <span>English-USD</span>
              </button>
              <span className="text-muted-foreground">Ship to: Ethiopia</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-2 md:gap-8">
          <button
            className="md:hidden p-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            <Menu className="h-6 w-6" />
          </button>

          <BrandLogo className="flex-shrink-0" />

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden md:flex flex-1 max-w-3xl">
            <div className="flex w-full">
              <div className="relative">
                <button
                  type="button"
                  className="flex items-center gap-2 h-11 px-4 bg-secondary border border-r-0 border-input rounded-l-md hover:bg-muted transition-colors"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                  <span className="text-sm whitespace-nowrap">
                    {selectedCategory?.name ?? "All Categories"}
                  </span>
                  <ChevronDown className="h-4 w-4 text-muted-foreground" />
                </button>
                {isMenuOpen && (
                  <div className="absolute top-full left-0 w-72 bg-card border border-border rounded-md shadow-lg mt-1 py-2 z-50 max-h-96 overflow-y-auto">
                    <button
                      type="button"
                      className="w-full text-left px-4 py-2 text-sm hover:bg-muted hover:text-primary transition-colors font-medium"
                      onClick={() => {
                        setSelectedCategory(null);
                        setIsMenuOpen(false);
                      }}
                    >
                      All Categories
                    </button>

                    {rootCategories.map((parent) => {
                      const children = (categories ?? []).filter(
                        (c) => c.parentCategoryId === parent.id
                      );
                      return (
                        <div key={parent.id}>
                          <button
                            type="button"
                            className="w-full text-left px-4 py-2 text-sm hover:bg-muted hover:text-primary transition-colors font-medium"
                            onClick={() => {
                              setSelectedCategory(parent);
                              setIsMenuOpen(false);
                            }}
                          >
                            {parent.name}
                          </button>
                          {children.map((child) => (
                            <button
                              key={child.id}
                              type="button"
                              className="w-full text-left px-8 py-1.5 text-sm text-muted-foreground hover:bg-muted hover:text-primary transition-colors"
                              onClick={() => {
                                setSelectedCategory(child);
                                setIsMenuOpen(false);
                              }}
                            >
                              {child.name}
                            </button>
                          ))}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <Input
                type="text"
                placeholder="Search products, suppliers, or categories..."
                className="h-11 rounded-none border-input focus-visible:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />

              <Button
                type="submit"
                variant="search"
                size="lg"
                className="h-11"
              >
                <Search className="h-5 w-5" />
                <span className="hidden sm:inline">Search</span>
              </Button>
            </div>
          </form>

          {/* Right Actions - Desktop */}
          <div className="hidden md:flex items-center gap-6">
            <Link
              to="/cart"
              className="flex flex-col items-center text-muted-foreground hover:text-primary transition-colors relative"
            >
              <ShoppingCart className="h-6 w-6" />
              <span className="text-xs mt-1">Cart</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>

            {isAuthenticated ? (
              <div className="flex items-center gap-2">
                <Button
                  variant="hero"
                  size="default"
                  onClick={() => navigate(accountRoute)}
                >
                  <LayoutDashboard className="h-4 w-4" />
                  {isAdmin ? "Dashboard" : "Account"}
                </Button>
                <Button variant="outline" size="default" onClick={handleLogout}>
                  <LogOut className="h-4 w-4" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                variant="hero"
                size="default"
                onClick={handleAuthClick}
              >
                <User className="h-4 w-4" />
                Sign In
              </Button>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex md:hidden items-center gap-3 ml-auto">
            <Link to="/cart" className="relative">
              <ShoppingCart className="h-6 w-6" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-primary-foreground text-xs rounded-full h-4 w-4 flex items-center justify-center text-[10px]">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
            <Button variant="hero" size="sm" onClick={handleAuthClick}>
              <User className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <form onSubmit={handleSearch} className="md:hidden mt-3">
          <div className="flex">
            <Input
              type="text"
              placeholder="Search..."
              className="h-10 rounded-l-md border-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Button
              type="submit"
              variant="search"
              size="default"
              className="h-10 rounded-r-md rounded-l-none"
            >
              <Search className="h-5 w-5" />
            </Button>
          </div>
        </form>
      </div>

      {/* Mobile Menu Drawer */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          />
          <div className="fixed left-0 top-0 bottom-0 w-80 bg-card z-50 shadow-xl md:hidden overflow-y-auto">
            <div className="p-4">
              <button
                className="absolute top-4 right-4"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <X className="h-6 w-6" />
              </button>

              <div className="mb-6">
                <BrandLogo />
              </div>

              {isAuthenticated ? (
                <div className="space-y-2 mb-6">
                  <Button
                    variant="hero"
                    className="w-full"
                    onClick={() => {
                      navigate(accountRoute);
                      setIsMobileMenuOpen(false);
                    }}
                  >
                    <LayoutDashboard className="h-4 w-4 mr-2" />
                    {isAdmin ? "Dashboard" : "My Account"}
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={handleLogout}
                  >
                    <LogOut className="h-4 w-4 mr-2" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Button
                  variant="hero"
                  className="w-full mb-6"
                  onClick={handleAuthClick}
                >
                  <User className="h-4 w-4 mr-2" />
                  Sign In
                </Button>
              )}

              <nav className="space-y-4">
                <div className="border-b border-border pb-4">
                  <h3 className="font-semibold mb-2">Browse</h3>
                  <Link
                    to="/products"
                    className="block py-2 text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    All Products
                  </Link>
                  <Link
                    to="/signup/supplier"
                    className="block py-2 text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Become a Supplier
                  </Link>
                  <Link
                    to="/rfq"
                    className="block py-2 text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    RFQs
                  </Link>
                  <Link
                    to="/purchase-orders"
                    className="block py-2 text-muted-foreground hover:text-primary transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Purchase Orders
                  </Link>
                </div>

                <div className="border-b border-border pb-4">
                  <h3 className="font-semibold mb-2">Categories</h3>
                  {rootCategories.map((parent) => {
                    const children = (categories ?? []).filter(
                      (c) => c.parentCategoryId === parent.id
                    );
                    return (
                      <div key={parent.id} className="mb-1">
                        <Link
                          to={`/products?category=${parent.id}`}
                          className="block py-2 text-muted-foreground hover:text-primary transition-colors"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {parent.name}
                        </Link>
                        {children.length > 0 && (
                          <div className="pl-4">
                            {children.map((child) => (
                              <Link
                                key={child.id}
                                to={`/products?category=${child.id}`}
                                className="block py-1.5 text-sm text-muted-foreground/80 hover:text-primary transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                — {child.name}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                <div>
                  <button className="flex items-center gap-2 py-2 text-muted-foreground hover:text-primary transition-colors">
                    <Globe className="h-5 w-5" />
                    English-USD
                  </button>
                  <span className="block py-2 text-muted-foreground text-sm">
                    Ship to: Ethiopia
                  </span>
                </div>
              </nav>
            </div>
          </div>
        </>
      )}
    </header>
  );
};