import { Link, useNavigate } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useAuth } from "@/context/AuthContext";
import {
    useCart,
    useUpdateCartItem,
    useRemoveCartItem,
} from "@/hooks/useCart";
import { useConvertCartToRFQ } from "@/hooks/useRFQ";
import {
    ArrowLeft,
    ShoppingCart,
    Trash2,
    AlertTriangle,
    Package,
    FileText,
} from "lucide-react";

export default function Cart() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const userId = user?.id;
    const { data: cart, isLoading, isError, error } = useCart(userId);
    const updateItem = useUpdateCartItem();
    const removeItem = useRemoveCartItem();
    const convertToRFQ = useConvertCartToRFQ();

    const updateQuantity = (cartItemId: number, quantity: number) => {
        if (quantity < 1) return;
        updateItem.mutate({ cartItemId, quantity });
    };

    if (!userId) {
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
                        <span className="font-semibold">My Cart</span>
                    </div>
                </header>
                <main className="container mx-auto px-4 py-12">
                    <Card className="p-8 max-w-md mx-auto text-center space-y-4">
                        <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto" />
                        <p className="text-muted-foreground">
                            Sign in to view your cart.
                        </p>
                        <Link to="/login">
                            <Button>Sign in</Button>
                        </Link>
                    </Card>
                </main>
            </div>
        );
    }

    if (isLoading) {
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
                        <span className="font-semibold">My Cart</span>
                    </div>
                </header>
                <main className="container mx-auto px-4 py-8">
                    <Skeleton className="h-64 w-full" />
                </main>
            </div>
        );
    }

    if (isError) {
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
                        <span className="font-semibold">My Cart</span>
                    </div>
                </header>
                <main className="container mx-auto px-4 py-8">
                    <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
                        Failed to load cart: {(error as Error)?.message ?? "Unknown error"}
                    </div>
                </main>
            </div>
        );
    }

    const items = cart?.items ?? [];
    const isEmpty = items.length === 0;

    // Separate in-stock vs out-of-stock for accurate totals
    const inStockItems = items.filter((i) => i.isInStock);
    const outOfStockItems = items.filter((i) => !i.isInStock);
    const hasOutOfStock = outOfStockItems.length > 0;

    const subtotal = inStockItems.reduce(
        (sum, item) => sum + (item.totalPrice ?? 0),
        0
    );
    const discount = cart?.discountAmount ?? 0;
    const tax = cart?.taxAmount ?? 0;
    const shipping = cart?.shippingCost ?? 0;
    const total = subtotal - discount + tax + shipping;
    const inStockItemCount = inStockItems.reduce(
        (sum, item) => sum + (item.quantity ?? 0),
        0
    );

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
                    <span className="font-semibold">My Cart</span>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8">
                {cart?.isExpired && (
                    <div className="mb-4 rounded-md border border-warning/40 bg-warning/5 p-4 text-sm flex gap-2 items-start">
                        <AlertTriangle className="h-4 w-4 text-warning mt-0.5 shrink-0" />
                        <div>
                            <p className="font-medium text-warning-foreground">Cart expired</p>
                            <p className="text-muted-foreground">
                                Items in this cart have expired. Remove them and re-add to continue.
                            </p>
                        </div>
                    </div>
                )}

                {isEmpty ? (
                    <Card className="p-12 text-center space-y-4 max-w-md mx-auto">
                        <ShoppingCart className="h-16 w-16 text-muted-foreground mx-auto" />
                        <h2 className="text-xl font-semibold">Your cart is empty</h2>
                        <p className="text-muted-foreground">
                            Browse products and add them to your cart to get started.
                        </p>
                        <Link to="/products">
                            <Button>
                                <Package className="h-4 w-4 mr-2" />
                                Browse products
                            </Button>
                        </Link>
                    </Card>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Items list */}
                        <div className="lg:col-span-2 space-y-3">
                            {items.map((item) => {
                                const outOfStock = !item.isInStock;
                                return (
                                    <Card
                                        key={item.id}
                                        className={`p-4 flex gap-4 items-start ${outOfStock ? "opacity-70" : ""
                                            }`}
                                    >
                                        <div className="w-20 h-20 rounded bg-muted overflow-hidden flex-shrink-0 flex items-center justify-center">
                                            {item.productImageUrl ? (
                                                <img
                                                    src={item.productImageUrl}
                                                    alt={item.productName}
                                                    className="w-full h-full object-cover"
                                                    onError={(e) => {
                                                        (e.currentTarget as HTMLImageElement).src =
                                                            "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=200&h=200&fit=crop";
                                                    }}
                                                />
                                            ) : (
                                                <Package className="h-8 w-8 text-muted-foreground" />
                                            )}
                                        </div>

                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="min-w-0">
                                                    <h3
                                                        className={`font-medium text-foreground truncate ${outOfStock ? "line-through" : ""
                                                            }`}
                                                    >
                                                        {item.productName}
                                                    </h3>
                                                    {item.variantName && (
                                                        <p className="text-sm text-muted-foreground">
                                                            {item.variantName}
                                                        </p>
                                                    )}
                                                </div>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => item.id && removeItem.mutate(item.id)}
                                                    disabled={removeItem.isPending}
                                                    title="Remove from cart"
                                                >
                                                    <Trash2 className="h-4 w-4 text-destructive" />
                                                </Button>
                                            </div>

                                            {outOfStock && (
                                                <Badge variant="destructive" className="mt-2 text-xs">
                                                    Out of stock — not included in total
                                                </Badge>
                                            )}

                                            <div className="flex items-center justify-between gap-4 mt-3">
                                                <div className="flex items-center gap-1.5">
                                                    <label
                                                        htmlFor={`qty-${item.id}`}
                                                        className="text-xs text-muted-foreground"
                                                    >
                                                        Qty:
                                                    </label>
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => {
                                                            const qty = Math.max(1, (item.quantity ?? 1) - 1);
                                                            if (item.id) updateQuantity(item.id, qty);
                                                        }}
                                                        disabled={
                                                            updateItem.isPending || outOfStock || (item.quantity ?? 1) <= 1
                                                        }
                                                        aria-label="Decrease quantity"
                                                    >
                                                        −
                                                    </Button>
                                                    <Input
                                                        id={`qty-${item.id}`}
                                                        type="number"
                                                        min={1}
                                                        max={item.maxAvailableQuantity ?? undefined}
                                                        value={item.quantity ?? 1}
                                                        onChange={(e) => {
                                                            const qty = Number(e.target.value);
                                                            if (item.id && qty >= 1) {
                                                                updateQuantity(item.id, qty);
                                                            }
                                                        }}
                                                        className="w-16 h-8 text-center"
                                                        disabled={updateItem.isPending || outOfStock}
                                                        inputMode="numeric"
                                                    />
                                                    <Button
                                                        type="button"
                                                        variant="outline"
                                                        size="icon"
                                                        className="h-8 w-8"
                                                        onClick={() => {
                                                            const max = item.maxAvailableQuantity ?? undefined;
                                                            const next = (item.quantity ?? 1) + 1;
                                                            if (item.id && (max == null || next <= max)) {
                                                                updateQuantity(item.id, next);
                                                            }
                                                        }}
                                                        disabled={
                                                            updateItem.isPending ||
                                                            outOfStock ||
                                                            (item.maxAvailableQuantity != null &&
                                                                (item.quantity ?? 1) >= item.maxAvailableQuantity)
                                                        }
                                                        aria-label="Increase quantity"
                                                    >
                                                        +
                                                    </Button>
                                                    {item.maxAvailableQuantity != null && (
                                                        <span className="text-xs text-muted-foreground">
                                                            / {item.maxAvailableQuantity}
                                                        </span>
                                                    )}
                                                </div>

                                                <div className="text-right">
                                                    <p className="text-xs text-muted-foreground">
                                                        {(item.unitPrice ?? 0).toFixed(2)} × {item.quantity}
                                                    </p>
                                                    <p
                                                        className={`font-semibold ${outOfStock
                                                            ? "text-muted-foreground line-through"
                                                            : "text-primary"
                                                            }`}
                                                    >
                                                        {(item.totalPrice ?? 0).toFixed(2)} ETB
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                );
                            })}
                        </div>

                        {/* Summary sidebar */}
                        <div className="lg:col-span-1">
                            <Card className="p-4 sticky top-4 space-y-4">
                                <h3 className="font-semibold text-lg">Order Summary</h3>

                                {hasOutOfStock && (
                                    <div className="rounded-md border border-destructive/40 bg-destructive/5 p-3 text-sm flex gap-2 items-start">
                                        <AlertTriangle className="h-4 w-4 text-destructive mt-0.5 shrink-0" />
                                        <div>
                                            <p className="font-medium">
                                                {outOfStockItems.length} out-of-stock item
                                                {outOfStockItems.length > 1 ? "s" : ""}
                                            </p>
                                            <p className="text-xs text-muted-foreground">
                                                These are excluded from the total. Remove them to
                                                proceed with checkout.
                                            </p>
                                        </div>
                                    </div>
                                )}

                                <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">
                                            Subtotal ({inStockItemCount} in-stock item
                                            {inStockItemCount === 1 ? "" : "s"})
                                        </span>
                                        <span>{subtotal.toFixed(2)} ETB</span>
                                    </div>
                                    {discount > 0 && (
                                        <div className="flex justify-between text-success">
                                            <span>Discount</span>
                                            <span>−{discount.toFixed(2)} ETB</span>
                                        </div>
                                    )}
                                    {tax > 0 && (
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Tax</span>
                                            <span>{tax.toFixed(2)} ETB</span>
                                        </div>
                                    )}
                                    {shipping > 0 && (
                                        <div className="flex justify-between">
                                            <span className="text-muted-foreground">Shipping</span>
                                            <span>{shipping.toFixed(2)} ETB</span>
                                        </div>
                                    )}
                                    <div className="border-t pt-2 flex justify-between font-semibold text-base">
                                        <span>Total</span>
                                        <span className="text-primary">
                                            {total.toFixed(2)} ETB
                                        </span>
                                    </div>
                                </div>

                                <Button
                                    className="w-full"
                                    size="lg"
                                    disabled={hasOutOfStock || inStockItemCount === 0}
                                >
                                    {hasOutOfStock
                                        ? "Remove out-of-stock items to continue"
                                        : "Checkout (coming soon)"}
                                </Button>
                                {!hasOutOfStock && (
                                    <p className="text-xs text-muted-foreground text-center">
                                        Checkout flow is coming in a future release.
                                    </p>
                                )}

                                {cart?.id && user?.id && !hasOutOfStock && inStockItemCount > 0 && (
                                    <Button
                                        variant="outline"
                                        className="w-full"
                                        onClick={() => {
                                            if (window.confirm("Convert this cart into an RFQ?")) {
                                                convertToRFQ.mutate(
                                                    { cartId: cart.id!, buyerId: user.companyId ?? user.id },
                                                    {
                                                        onSuccess: () => navigate("/rfq"),
                                                    }
                                                );
                                            }
                                        }}
                                        disabled={convertToRFQ.isPending}
                                    >
                                        <FileText className="h-4 w-4 mr-2" />
                                        {convertToRFQ.isPending
                                            ? "Converting..."
                                            : "Convert to RFQ"}
                                    </Button>
                                )}

                                <Link to="/products">
                                    <Button variant="outline" className="w-full">
                                        Continue shopping
                                    </Button>
                                </Link>
                            </Card>
                        </div>
                    </div>
                )}
            </main>
        </div>
    );
}