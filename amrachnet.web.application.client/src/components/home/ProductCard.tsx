import { Link } from "react-router-dom";
import { Star, Shield, Truck, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { components } from "@/types/generated";

type ProductDto = components["schemas"]["ProductDto"];

interface ProductCardProps {
  product: ProductDto;
}

function priceLabel(product: ProductDto): string {
  const { minPrice, maxPrice } = product;
  const variants = product.variants ?? [];
  const prices =
    minPrice != null && maxPrice != null
      ? [minPrice, maxPrice]
      : variants
          .map((v) => v.price)
          .filter((p): p is number => typeof p === "number");
  if (prices.length === 0) return "—";
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const currency = variants[0]?.currency ?? "ETB";
  if (min === max) return `${currency} ${min.toFixed(2)}`;
  return `${currency} ${min.toFixed(2)} – ${max.toFixed(2)}`;
}

function imageUrl(product: ProductDto): string {
  const primary =
    product.images?.find((img) => img.isPrimary) ?? product.images?.[0];
  return (
    primary?.imageUrl ??
    "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop"
  );
}

export const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <Link
      to={`/products/${product.id}`}
      className="group bg-card rounded-lg overflow-hidden shadow-card hover:shadow-card-hover transition-all duration-300 flex flex-col"
    >
      <div className="relative h-48 overflow-hidden bg-muted">
        <img
          src={imageUrl(product)}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).src =
              "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=400&h=300&fit=crop";
          }}
        />
        {product.isActive && (
          <Badge className="absolute top-2 left-2 bg-success text-success-foreground text-xs">
            <Shield className="h-3 w-3 mr-1" />
            Available
          </Badge>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-sm font-medium text-foreground line-clamp-2 group-hover:text-primary transition-colors mb-2">
          {product.name}
        </h3>

        <div className="mb-2">
          <span className="text-lg font-bold text-primary">
            {priceLabel(product)}
          </span>
          <span className="text-xs text-muted-foreground ml-2">
            / {product.unitOfMeasure ?? "piece"}
          </span>
        </div>

        <p className="text-xs text-muted-foreground mb-3">
          Min. order: {product.minimumOrderQuantity ?? 1}{" "}
          {product.unitOfMeasure ?? "piece"}
        </p>

        {product.supplierRating != null && (
          <div className="flex items-center gap-1 mb-3">
            <div className="flex items-center">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={`h-3 w-3 ${
                    i < Math.floor(product.supplierRating ?? 0)
                      ? "text-warning fill-warning"
                      : "text-muted"
                  }`}
                />
              ))}
            </div>
            <span className="text-xs text-muted-foreground">
              {(product.supplierRating ?? 0).toFixed(1)}
            </span>
          </div>
        )}

        <div className="mt-auto pt-3 border-t border-border">
          <p className="text-xs text-muted-foreground mb-1">
            {product.supplierName ?? "Unknown supplier"}
          </p>
          <div className="flex items-center gap-1 text-xs text-success">
            <Truck className="h-3 w-3" />
            Ships in {product.leadTimeDays ?? 0} day
            {(product.leadTimeDays ?? 0) === 1 ? "" : "s"}
          </div>
          {product.totalStock != null && (
            <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
              <Package className="h-3 w-3" />
              {product.totalStock} in stock
            </div>
          )}
        </div>
      </div>
    </Link>
  );
};