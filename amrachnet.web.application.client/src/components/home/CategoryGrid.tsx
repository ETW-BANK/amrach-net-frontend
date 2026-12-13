import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { productService } from "@/api/productService";
import { Skeleton } from "@/components/ui/skeleton";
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
  return "🏷️";
};

export const CategoryGrid = () => {
  const { data: categories, isLoading } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: () => productService.listCategories(),
    staleTime: 5 * 60_000,
  });

  const top = (categories ?? []).slice(0, 6);

  return (
    <section className="py-12 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground">
              Explore Categories
            </h2>
            <p className="text-muted-foreground mt-1">
              Find products across all industries
            </p>
          </div>
          <Link
            to="/products"
            className="flex items-center gap-2 text-primary hover:underline font-medium"
          >
            View all products
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {[...Array(6)].map((_, i) => (
              <Skeleton key={i} className="h-40 w-full" />
            ))}
          </div>
        ) : top.length === 0 ? (
          <div className="text-center py-8 text-muted-foreground">
            No categories yet.
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {top.map((cat) => (
              <Link
                key={cat.id}
                to={`/products?category=${cat.id}`}
                className="group bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 p-6 flex flex-col items-center justify-center text-center"
              >
                <span className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-300">
                  {iconFor(cat.name)}
                </span>
                <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                  {cat.name}
                </h3>
                {cat.productCount > 0 && (
                  <p className="text-xs text-muted-foreground mt-1">
                    {cat.productCount} products
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};