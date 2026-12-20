import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { ProductCard } from "@/components/home/ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { ArrowLeft, Search, X } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { productService } from "@/api/productService";
import type { Category } from "@/types/product";

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get("category");
  const categoryId = categoryParam ? Number(categoryParam) : 0;

  // Fetch categories
  const { data: categories } = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: () => productService.listCategories(),
    staleTime: 5 * 60_000,
  });

  const allCategories = categories ?? [];
  const activeCategory = allCategories.find((c) => c.id === categoryId);

  // All category IDs in the selected category's subtree (parent + children)
  const categoryIdsInSubtree: number[] = [];
  if (categoryId > 0) {
    categoryIdsInSubtree.push(categoryId);
    allCategories
      .filter((c) => c.parentCategoryId === categoryId)
      .forEach((child) => categoryIdsInSubtree.push(child.id));
  }

  // Fetch all products, filter client-side by category subtree
  const { data: products, isLoading, isError, error } = useProducts();
  const [search, setSearch] = useState("");

 const filtered = (products ?? [])
  .filter((p) =>
    categoryId > 0
      ? p.categoryId != null && categoryIdsInSubtree.includes(p.categoryId)
      : true
  )
  .filter((p) =>
    search
      ? `${p.name} ${p.categoryName ?? ""} ${p.supplierName ?? ""}`
          .toLowerCase()
          .includes(search.toLowerCase())
      : true
  );

  const clearCategory = () => {
    searchParams.delete("category");
    setSearchParams(searchParams);
  };

  const title = activeCategory ? activeCategory.name : "Browse Products";

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <BrandLogo />
          <Link to="/">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" /> Home
            </Button>
          </Link>
          <span className="font-semibold">
            {activeCategory ? activeCategory.name : "All Products"}
          </span>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-semibold">{title}</h1>
            {activeCategory && (
              <Button
                variant="outline"
                size="sm"
                onClick={clearCategory}
                className="gap-1"
              >
                <X className="h-3 w-3" />
                Clear filter
              </Button>
            )}
          </div>
          <div className="relative max-w-xs w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search products…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Subcategory chips — shown when a parent with children is selected */}
        {activeCategory &&
          (() => {
            const children = allCategories.filter(
              (c) => c.parentCategoryId === activeCategory.id
            );
            if (children.length === 0) return null;
            return (
              <div className="flex flex-wrap gap-2">
                {children.map((child) => (
                  <Link
                    key={child.id}
                    to={`/products?category=${child.id}`}
                    className="px-3 py-1 rounded-full border border-border text-sm text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                  >
                    {child.name}
                  </Link>
                ))}
              </div>
            );
          })()}

        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <Skeleton key={i} className="h-80 w-full" />
            ))}
          </div>
        ) : isError ? (
          <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
            Failed to load products: {(error as Error)?.message ?? "Unknown error"}
          </div>
        ) : filtered.length === 0 ? (
          <Card className="p-8 text-center text-muted-foreground">
            {activeCategory
              ? `No products in ${activeCategory.name}.`
              : "No products found."}
          </Card>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </main>
    </div>
  );
}