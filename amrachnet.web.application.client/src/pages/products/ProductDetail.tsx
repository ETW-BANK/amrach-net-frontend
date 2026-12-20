import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useProduct } from "@/hooks/useProducts";
import { ArrowLeft, ShoppingCart, Shield, Truck, Star, Package } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useAddToCart } from "@/hooks/useCart";
import { toast } from "sonner";
import SupplierRatingWidget from "@/components/ratings/SupplierRatingWidget";
// REMOVE: import SupplierRatingInput from "@/components/ratings/SupplierRatingInput";

export default function ProductDetail() {
    const { id } = useParams<{ id: string }>();
    const productId = Number(id);
    const { data: product, isLoading, isError, error } = useProduct(productId);
    const { user } = useAuth();
    const addToCart = useAddToCart();
    const isAuthenticated = !!user;
    const [selectedVariantId, setSelectedVariantId] = useState<number | null>(null);
    const [quantity, setQuantity] = useState(1);

    if (isLoading) return <Skeleton className="h-96 w-full max-w-4xl mx-auto mt-8" />;
    if (isError || !product) {
        return (
            <div className="container mx-auto px-4 py-8">
                <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
                    Failed to load product: {(error as Error)?.message ?? "Not found"}
                </div>
                <Link to="/products" className="text-primary hover:underline mt-4 inline-block">
                    ← Back to products
                </Link>
            </div>
        );
    }

    const selectedVariant =
        product.variants?.find((v) => v.id === selectedVariantId) ??
        product.variants?.[0];

    const image = product.images?.find((i) => i.isPrimary)?.imageUrl
        ?? product.images?.[0]?.imageUrl
        ?? "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop";

    return (
        <div className="min-h-screen bg-background">
            <header className="border-b bg-card">
                <div className="container mx-auto px-4 py-4 flex items-center gap-3">
                    <BrandLogo />
                    <Link to="/products">
                        <Button variant="ghost" size="sm">
                            <ArrowLeft className="h-4 w-4 mr-1" /> Products
                        </Button>
                    </Link>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Image */}
                    <div>
                        <div className="aspect-square rounded-lg overflow-hidden bg-muted">
                            <img
                                src={image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                                onError={(e) => {
                                    (e.currentTarget as HTMLImageElement).src =
                                        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800&h=600&fit=crop";
                                }}
                            />
                        </div>
                        {product.images && product.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-2 mt-2">
                                {product.images.map((img) => (
                                    <div key={img.id} className="aspect-square rounded bg-muted overflow-hidden">
                                        <img src={img.imageUrl} alt="" className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Details */}
                    <div className="space-y-4">
                        <div>
                            <Badge variant="secondary">{product.categoryName ?? "Uncategorized"}</Badge>
                            <h1 className="text-2xl font-semibold mt-2">{product.name}</h1>
                            <p className="text-sm text-muted-foreground mt-1">{product.description}</p>
                        </div>

                        {/* Read-only supplier rating display — NO widget/button here */}
                        {product.supplierName && (
                            <div className="flex items-center gap-2 text-sm">
                                <span className="text-muted-foreground">Supplier:</span>
                                <span className="font-medium">{product.supplierName}</span>
                                {product.supplierRating != null && (
                                    <span className="flex items-center gap-1 text-warning">
                                        <Star className="h-4 w-4 fill-warning" />
                                        {product.supplierRating.toFixed(1)}
                                    </span>
                                )}
                            </div>
                        )}

                        {selectedVariant && (
                            <div className="text-2xl font-bold text-primary">
                                {selectedVariant.currency} {selectedVariant.price}
                                <span className="text-sm text-muted-foreground ml-2">
                                    / {product.unitOfMeasure ?? "piece"}
                                </span>
                            </div>
                        )}

                        {product.variants && product.variants.length > 0 && (
                            <Card className="p-4 space-y-3">
                                <p className="text-sm font-medium">Choose variant</p>
                                <div className="flex flex-wrap gap-2">
                                    {product.variants.map((v) => (
                                        <button
                                            key={v.id}
                                            onClick={() => setSelectedVariantId(v.id ?? null)}
                                            className={`px-3 py-1.5 rounded border text-sm ${(selectedVariantId ?? product.variants?.[0]?.id) === v.id
                                                ? "border-primary bg-primary/10 text-primary"
                                                : "border-border hover:border-primary/50"
                                                }`}
                                        >
                                            {v.variantName} — {v.currency} {v.price}
                                        </button>
                                    ))}
                                </div>
                            </Card>
                        )}

                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Package className="h-4 w-4" />
                                MOQ: {product.minimumOrderQuantity} {product.unitOfMeasure}
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground">
                                <Truck className="h-4 w-4" />
                                Ships in {product.leadTimeDays} day{product.leadTimeDays === 1 ? "" : "s"}
                            </div>
                            <div className="flex items-center gap-2 text-success">
                                <Shield className="h-4 w-4" />
                                {product.isActive ? "Available" : "Currently unavailable"}
                            </div>
                            {product.totalStock != null && (
                                <div className="flex items-center gap-2 text-muted-foreground">
                                    <Package className="h-4 w-4" />
                                    {product.totalStock} in stock
                                </div>
                            )}
                        </div>

                        <div className="flex items-end gap-3 pt-4 border-t">
                            <div className="space-y-1">
                                <label className="text-xs text-muted-foreground">Quantity</label>
                                <Input
                                    type="number"
                                    min={product.minimumOrderQuantity}
                                    value={quantity}
                                    onChange={(e) =>
                                        setQuantity(
                                            Math.max(product.minimumOrderQuantity ?? 1, Number(e.target.value))
                                        )
                                    }
                                    className="w-24"
                                />
                            </div>
                            <Button
                                size="lg"
                                className="flex-1"
                                disabled={
                                    !isAuthenticated || !selectedVariant || addToCart.isPending
                                }
                                onClick={() => {
                                    if (!user) {
                                        toast.error("Please sign in to add items to your cart");
                                        return;
                                    }
                                    if (!selectedVariant?.id) {
                                        toast.error("Please select a variant");
                                        return;
                                    }
                                    addToCart.mutate({
                                        userId: user.id,
                                        productVariantId: selectedVariant.id,
                                        quantity,
                                    });
                                }}
                            >
                                <ShoppingCart className="h-4 w-4 mr-2" />
                                {addToCart.isPending
                                    ? "Adding…"
                                    : isAuthenticated
                                        ? "Add to Cart"
                                        : "Sign in to add to cart"}
                            </Button>
                        </div>
                        {!isAuthenticated && (
                            <p className="text-xs text-muted-foreground">
                                <Link to="/login" className="text-primary hover:underline">
                                    Sign in
                                </Link>{" "}
                                to add items to your cart.
                            </p>
                        )}
                    </div>
                </div>

                {/* Supplier ratings — the only place to submit a rating */}
                {product.supplierId && (
                    <div className="mt-8">
                        <SupplierRatingWidget supplierId={product.supplierId} />
                    </div>
                )}
            </main>
        </div>
    );
}