import { useState } from "react";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useAuth } from "@/context/AuthContext";
import { useBuyerPOs, useSupplierPOs } from "@/hooks/usePO";
import { PO_STATUS, PO_STATUS_LABEL, type POStatusValue } from "@/api/poService";
import { ArrowLeft, ShoppingBag, Truck, Wallet } from "lucide-react";

const STATUS_COLOR: Record<POStatusValue, string> = {
  [PO_STATUS.Pending]: "bg-warning/10 text-warning",
  [PO_STATUS.Confirmed]: "bg-info/10 text-info",
  [PO_STATUS.Processing]: "bg-info/10 text-info",
  [PO_STATUS.Shipped]: "bg-primary/10 text-primary",
  [PO_STATUS.Delivered]: "bg-success/10 text-success",
  [PO_STATUS.Cancelled]: "bg-destructive/10 text-destructive",
  [PO_STATUS.Disputed]: "bg-destructive/10 text-destructive",
  [PO_STATUS.PartiallyDelivered]: "bg-warning/10 text-warning",
  [PO_STATUS.Completed]: "bg-success/10 text-success",
  [PO_STATUS.Paid]: "bg-success/10 text-success",
  [PO_STATUS.Refunded]: "bg-muted text-muted-foreground",
  [PO_STATUS.OnHold]: "bg-muted text-muted-foreground",
};

function StatusBadge({ status }: { status?: number }) {
  if (!status) return null;
  const label = PO_STATUS_LABEL[status as POStatusValue] ?? "Unknown";
  const color = STATUS_COLOR[status as POStatusValue] ?? "bg-muted";
  return (
    <Badge className={`${color} text-xs`} variant="secondary">
      {label}
    </Badge>
  );
}

function formatDate(iso?: string | null): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  } catch {
    return "—";
  }
}

function formatCurrency(n?: number | null): string {
  return `${(n ?? 0).toFixed(2)} ETB`;
}

export default function POList() {
  const { user } = useAuth();
  const companyId = user?.companyId;
  const hasSupplierRole =
    user?.roles?.includes("Supplier") || user?.roles?.includes("Hybrid");
  const hasBuyerRole =
    user?.roles?.includes("Buyer") || user?.roles?.includes("Hybrid");

  const [tab, setTab] = useState<string>(hasBuyerRole ? "buyer" : "supplier");

  const buyerPOs = useBuyerPOs(companyId ?? undefined);
const supplierPOs = useSupplierPOs(companyId ?? undefined);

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
          <span className="font-semibold">Purchase Orders</span>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        <h1 className="text-2xl font-semibold">Purchase Orders</h1>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            {hasBuyerRole && (
              <TabsTrigger value="buyer">
                My Purchase Orders
                {buyerPOs.data && buyerPOs.data.length > 0 && (
                  <span className="ml-1 text-xs">({buyerPOs.data.length})</span>
                )}
              </TabsTrigger>
            )}
            {hasSupplierRole && (
              <TabsTrigger value="supplier">
                Orders as Supplier
                {supplierPOs.data && supplierPOs.data.length > 0 && (
                  <span className="ml-1 text-xs">({supplierPOs.data.length})</span>
                )}
              </TabsTrigger>
            )}
          </TabsList>

          {hasBuyerRole && (
            <TabsContent value="buyer" className="mt-4">
              <POListBody
                query={buyerPOs}
                emptyText="You haven't placed any orders yet."
                emptyHint="Win an RFQ and create a Purchase Order to get started."
                perspective="buyer"
              />
            </TabsContent>
          )}

          {hasSupplierRole && (
            <TabsContent value="supplier" className="mt-4">
              <POListBody
                query={supplierPOs}
                emptyText="No purchase orders yet."
                emptyHint="Browse RFQs and submit quotes to win orders."
                perspective="supplier"
              />
            </TabsContent>
          )}
        </Tabs>
      </main>
    </div>
  );
}

interface POListBodyProps {
  query: ReturnType<typeof useBuyerPOs>;
  emptyText: string;
  emptyHint?: string;
  perspective: "buyer" | "supplier";
}

function POListBody({ query, emptyText, emptyHint, perspective }: POListBodyProps) {
  const { data, isLoading, isError, error } = query;

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[...Array(4)].map((_, i) => (
          <Skeleton key={i} className="h-40 w-full" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
        Failed to load purchase orders:{" "}
        {(error as Error)?.message ?? "Unknown error"}
      </div>
    );
  }

  const pos = data ?? [];

  if (pos.length === 0) {
    return (
      <Card className="p-12 text-center space-y-4">
        <ShoppingBag className="h-12 w-12 text-muted-foreground mx-auto" />
        <p className="text-muted-foreground">{emptyText}</p>
        {emptyHint && <p className="text-xs text-muted-foreground">{emptyHint}</p>}
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {pos.map((po) => (
        <Link
          key={po.id}
          to={`/purchase-orders/${po.id}`}
          className="block hover:no-underline"
        >
          <Card className="p-4 h-full hover:shadow-card-hover transition-shadow space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-semibold text-foreground truncate">
                  {po.poNumber}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {perspective === "buyer"
                    ? `Supplier: ${po.supplierName ?? "—"}`
                    : `Buyer: ${po.buyerName ?? "—"}`}
                </p>
              </div>
              <StatusBadge status={po.status} />
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-primary text-lg">
                {formatCurrency(po.totalAmount)}
              </span>
              <span className="text-xs text-muted-foreground">
                {formatDate(po.createdAt)}
              </span>
            </div>

            <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1 border-t">
              <span className="flex items-center gap-1">
                <ShoppingBag className="h-3 w-3" />
                {po.lineItemCount ?? 0} item{po.lineItemCount === 1 ? "" : "s"}
              </span>
              <span className="flex items-center gap-1">
                <Truck className="h-3 w-3" />
                {po.deliveredPercentage ?? 0}% delivered
              </span>
              <span className="flex items-center gap-1">
                <Wallet className="h-3 w-3" />
                {po.paidPercentage ?? 0}% paid
              </span>
            </div>

            {po.quoteNumber && (
              <p className="text-xs text-muted-foreground">
                From quote {po.quoteNumber}
              </p>
            )}
          </Card>
        </Link>
      ))}
    </div>
  );
}