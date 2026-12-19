import { useState } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  ChevronRight,
  ChevronDown,
  Shield,
  Truck,
  CreditCard,
  Headphones,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { productService } from "@/api/productService";
import { useAuth } from "@/context/AuthContext";
import type { Category } from "@/types/product";

const iconFor = (name: string): string => {
  const n = name.toLowerCase();
  if (n.includes("electronic")) return "📱";
  if (n.includes("apparel") || n.includes("fashion")) return "👕";
  if (n.includes("home") || n.includes("garden")) return "🏠";
  if (n.includes("sport")) return "⚽";
  if (n.includes("auto")) return "🚗";
  if (n.includes("machine") || n.includes("industrial")) return "⚙️";
  if (n.includes("beauty") || n.includes("health")) return "💄";
  if (n.includes("packag")) return "📦";
  if (n.includes("construction") || n.includes("building")) return "🏗️";
  if (n.includes("pharmaceutical") || n.includes("medical")) return "💊";
  if (n.includes("textile")) return "🧵";
  if (n.includes("circular")) return "♻️";
  if (n.includes("agriculture") || n.includes("food")) return "🌾";
  if (n.includes("chemical") || n.includes("plastic")) return "🧪";
  if (n.includes("metal") || n.includes("mineral")) return "⛏️";
  if (n.includes("leather")) return "👜";
  return "🏷️";
};

export const HeroSection = () => {
  const { isAuthenticated } = useAuth();
  const [expandedId, setExpandedId] = useState<number | null>(null);

  const { data: categories } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: () => productService.listCategories(),
    staleTime: 5 * 60_000,
  });

  // ALL root categories — no slice limit
  const topCategories = (categories ?? []).filter(
    (c) => c.parentCategoryId == null
  );

  return (
    <section className="bg-gradient-to-br from-secondary via-background to-secondary">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-12 gap-6">
          {/* Categories Sidebar */}
          <div className="col-span-3 hidden lg:block">
            <div className="bg-card rounded-lg shadow-card overflow-hidden">
              <div className="bg-gradient-hero text-primary-foreground px-4 py-3">
                <h3 className="font-semibold">Categories</h3>
              </div>
              <div className="p-2 max-h-[380px] overflow-y-auto">
                {topCategories.length === 0 ? (
                  <p className="px-3 py-2 text-sm text-muted-foreground">
                    Loading categories…
                  </p>
                ) : (
                  topCategories.map((cat) => {
                    const children = (categories ?? []).filter(
                      (c) => c.parentCategoryId === cat.id
                    );
                    const hasChildren = children.length > 0;
                    const isOpen = expandedId === cat.id;

                    return (
                      <div key={cat.id} className="mb-1">
                        <div className="flex items-center gap-1">
                          {hasChildren ? (
                            <button
                              type="button"
                              aria-expanded={isOpen}
                              aria-label={isOpen ? "Collapse" : "Expand"}
                              onClick={() =>
                                setExpandedId(isOpen ? null : cat.id)
                              }
                              className="p-1 ml-1 text-muted-foreground hover:text-primary transition-colors"
                            >
                              {isOpen ? (
                                <ChevronDown className="h-4 w-4" />
                              ) : (
                                <ChevronRight className="h-4 w-4" />
                              )}
                            </button>
                          ) : (
                            <span className="w-6 ml-1" />
                          )}

                          <Link
                            to={`/products?category=${cat.id}`}
                            className="flex items-center gap-3 px-2 py-2 rounded-md hover:bg-muted transition-colors group flex-1 min-w-0"
                          >
                            <span className="text-lg flex-shrink-0">
                              {iconFor(cat.name)}
                            </span>
                            <span className="text-sm text-foreground group-hover:text-primary transition-colors flex-1 truncate">
                              {cat.name}
                            </span>
                            <ArrowRight className="h-4 w-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                          </Link>
                        </div>

                        {/* Children — hidden by default, shown only when expanded */}
                        {hasChildren && isOpen && (
                          <div className="pl-7 border-l-2 border-border ml-5">
                            {children.map((child) => (
                              <Link
                                key={child.id}
                                to={`/products?category=${child.id}`}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-md hover:bg-muted transition-colors"
                              >
                                <span className="text-xs text-muted-foreground hover:text-primary">
                                  {child.name}
                                </span>
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
                <Link
                  to="/products"
                  className="flex items-center gap-3 px-3 py-2.5 mt-1 rounded-md hover:bg-muted transition-colors group"
                >
                  <span className="text-lg">📋</span>
                  <span className="text-sm text-primary font-medium group-hover:underline">
                    View all products
                  </span>
                </Link>
              </div>
            </div>
          </div>

          {/* Hero Banner */}
          <div className="col-span-12 lg:col-span-6">
            <div className="relative h-[380px] rounded-lg overflow-hidden bg-gradient-hero shadow-lg">
              <div className="absolute inset-0 bg-gradient-to-r from-primary/90 to-transparent" />
              <img
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=400&fit=crop"
                alt="Hero"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 flex flex-col justify-center p-8">
                <span className="text-primary-foreground/80 text-sm font-medium mb-2">
                  GLOBAL B2B MARKETPLACE
                </span>
                <h1 className="text-4xl font-bold text-primary-foreground mb-4 leading-tight">
                  Source from <br />Global Suppliers
                </h1>
                <p className="text-primary-foreground/90 mb-6 max-w-md">
                  Connect with verified manufacturers and suppliers worldwide.
                  Get competitive prices on bulk orders.
                </p>
                <div className="flex gap-4">
                  <Link to="/products">
                    <Button variant="secondary" size="lg">
                      Start Sourcing
                      <ArrowRight className="h-4 w-4" />
                    </Button>
                  </Link>
                  <Link to="/products">
                    <Button
                      variant="outline"
                      size="lg"
                      className="bg-primary-foreground/10 border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/20"
                    >
                      Browse Products
                    </Button>
                  </Link>
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-4 gap-4 mt-6">
              {[
                { icon: Shield, label: "Trade Assurance" },
                { icon: Truck, label: "Fast Shipping" },
                { icon: CreditCard, label: "Secure Payment" },
                { icon: Headphones, label: "24/7 Support" },
              ].map(({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-card rounded-lg p-3 shadow-card"
                >
                  <div className="bg-success/10 text-success rounded-full p-2">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-medium text-foreground">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="col-span-12 lg:col-span-3 space-y-4">
            {!isAuthenticated && (
              <div className="bg-card rounded-lg shadow-card p-4">
                <h4 className="font-semibold text-foreground mb-3">
                  Sign in to access
                </h4>
                <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                  <li className="flex items-center gap-2">
                    <span className="text-success">✓</span> Personalized recommendations
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-success">✓</span> Order management
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-success">✓</span> Exclusive deals
                  </li>
                </ul>
                <Link to="/login">
                  <Button variant="hero" className="w-full">
                    Sign In
                  </Button>
                </Link>
                <p className="text-center text-xs text-muted-foreground mt-3">
                  New user?{" "}
                  <Link to="/signup" className="text-primary hover:underline">
                    Join free
                  </Link>
                </p>
              </div>
            )}

            <div className="bg-gradient-to-br from-primary/10 to-accent/5 rounded-lg p-4 border border-primary/20">
              <h4 className="font-semibold text-foreground mb-2">
                Get Quotes Fast
              </h4>
              <p className="text-sm text-muted-foreground mb-3">
                {isAuthenticated
                  ? "Submit an RFQ and receive quotes from suppliers"
                  : "Sign up to submit an RFQ and receive quotes from suppliers"}
              </p>
              <Link to={isAuthenticated ? "/rfq/new" : "/signup"}>
                <Button variant="default" size="sm" className="w-full">
                  Request for Quotation
                </Button>
              </Link>
            </div>

            <Link
              to="/signup"
              className="block relative h-32 rounded-lg overflow-hidden group"
            >
              <img
                src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=150&fit=crop"
                alt="Promo"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-foreground/80 to-transparent flex items-center p-4">
                <div>
                  <p className="text-xs text-primary-foreground/80">
                    LIMITED TIME
                  </p>
                  <p className="text-lg font-bold text-primary-foreground">
                    New User Deals
                  </p>
                  <p className="text-xs text-primary-foreground/80">
                    Up to 70% OFF
                  </p>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};