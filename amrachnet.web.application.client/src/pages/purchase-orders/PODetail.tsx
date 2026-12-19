import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useAuth } from "@/context/AuthContext";
import {
  usePO,
  useConfirmDelivery,
  useCancelPO,
  useUpdatePOStatus,
} from "@/hooks/usePO";
import { PO_STATUS, PO_STATUS_LABEL, type POStatusValue } from "@/api/poService";
import {
  ArrowLeft, Package, Truck, Clock, FileText, CheckCircle, XCircle,
} from "lucide-react";

function formatDate(iso?: string | null): string {
  if (!iso) return "—";
  try {
    return new Date(iso).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch {
    return "—";
  }
}

function formatCurrency(n?: number | null): string {
  return `${(n ?? 0).toFixed(2)} ETB`;
}

export default function PODetail() {
  const { id } = useParams<{ id: string }>();
  const poId = Number(id);
  const { user } = useAuth();

  const po = usePO(poId);
  const confirmDelivery = useConfirmDelivery(poId);
  const cancelPO = useCancelPO(poId);
  const updateStatus = useUpdatePOStatus(poId);

  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [confirmDialogOpen, setConfirmDialogOpen] = useState(false);

  const isBuyer =
    user?.companyId != null && po.data?.buyerId === user.companyId;
  const isSupplier =
    user?.companyId != null && po.data?.supplierId === user.companyId;
  const status = po.data?.status as POStatusValue | undefined;

  const canConfirmOrder = isSupplier && status === PO_STATUS.Pending;
  const canMarkProcessing = isSupplier && status === PO_STATUS.Confirmed;
  const canMarkShipped = isSupplier && status === PO_STATUS.Processing;
  const canConfirmDelivery = isBuyer && status === PO_STATUS.Shipped;
  const canCancel =
    (isBuyer || isSupplier) &&
    status !== undefined &&
    (status === PO_STATUS.Pending ||
      status === PO_STATUS.Confirmed ||
      status === PO_STATUS.Processing);

  if (po.isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center gap-3">
            <BrandLogo />
            <Link to="/purchase-orders">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-1" /> Purchase Orders
              </Button>
            </Link>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <Skeleton className="h-64 w-full" />
        </main>
      </div>
    );
  }

  if (po.isError || !po.data) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center gap-3">
            <BrandLogo />
            <Link to="/purchase-orders">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-1" /> Purchase Orders
              </Button>
            </Link>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
            Failed to load purchase order:{" "}
            {(po.error as Error)?.message ?? "Not found"}
          </div>
        </main>
      </div>
    );
  }

  const p = po.data;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <BrandLogo />
          <Link to="/purchase-orders">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" /> Purchase Orders
            </Button>
          </Link>
          <span className="font-semibold truncate">{p.poNumber}</span>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold">{p.poNumber}</h1>
              <Badge variant="secondary" className="text-xs">
                {PO_STATUS_LABEL[status as POStatusValue] ?? "Unknown"}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">
              Created {formatDate(p.createdAt)}
            </p>
          </div>

          <div className="flex gap-2 flex-wrap">
            {canConfirmOrder && (
              <Button
                onClick={() =>
                  updateStatus.mutate({
                    newStatus: PO_STATUS.Confirmed,
                    reason: "Order confirmed by supplier",
                  })
                }
                disabled={updateStatus.isPending}
              >
                <CheckCircle className="h-4 w-4 mr-1" /> Confirm Order
              </Button>
            )}
            {canMarkProcessing && (
              <Button
                onClick={() =>
                  updateStatus.mutate({
                    newStatus: PO_STATUS.Processing,
                    reason: "Order acknowledged",
                  })
                }
                disabled={updateStatus.isPending}
              >
                <Package className="h-4 w-4 mr-1" /> Start Processing
              </Button>
            )}
            {canMarkShipped && (
              <Button
                onClick={() =>
                  updateStatus.mutate({
                    newStatus: PO_STATUS.Shipped,
                    reason: "Order shipped",
                  })
                }
                disabled={updateStatus.isPending}
              >
                <Truck className="h-4 w-4 mr-1" /> Mark as Shipped
              </Button>
            )}
            {canConfirmDelivery && (
              <Button
                onClick={() => setConfirmDialogOpen(true)}
                disabled={confirmDelivery.isPending}
              >
                <CheckCircle className="h-4 w-4 mr-1" /> Confirm Delivery
              </Button>
            )}
            {canCancel && (
              <Button
                variant="outline"
                onClick={() => setCancelDialogOpen(true)}
              >
                <XCircle className="h-4 w-4 mr-1" /> Cancel
              </Button>
            )}
          </div>
        </div>

        <Card className="p-6 space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Buyer</p>
              <p className="font-medium">{p.buyerName ?? "—"}</p>
              <p className="text-xs text-muted-foreground">{p.buyerCompany}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Supplier</p>
              <p className="font-medium">{p.supplierName ?? "—"}</p>
              <p className="text-xs text-muted-foreground">
                {p.supplierCompany}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Total Amount</p>
              <p className="font-semibold text-primary text-lg">
                {formatCurrency(p.totalAmount)}
              </p>
            </div>
            <div>
              <p className="text-muted-foreground">Source</p>
              {p.quoteNumber && (
                <p className="text-xs">Quote {p.quoteNumber}</p>
              )}
              {p.rfqNumber && (
                <p className="text-xs text-muted-foreground">
                  RFQ {p.rfqNumber}
                </p>
              )}
            </div>
          </div>
        </Card>

        {p.lineItems && p.lineItems.length > 0 && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Line items ({p.lineItems.length})
            </h2>
            <div className="space-y-3">
              {p.lineItems.map((li, idx) => (
                <div
                  key={li.id ?? idx}
                  className="border border-border rounded-md p-3 flex justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-medium truncate">
                      {li.productName ?? "Unknown product"}
                      {li.variantName ? ` — ${li.variantName}` : ""}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatCurrency(li.unitPrice)} × {li.quantity}{" "}
                      {li.unitOfMeasure}
                    </p>
                    {li.deliveryStatus != null && (
                      <Badge variant="secondary" className="mt-2 text-xs">
                        Delivery: {li.deliveryStatus}
                      </Badge>
                    )}
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <p className="font-semibold">
                      {formatCurrency(li.totalPrice)}
                    </p>
                    {li.deliveredQuantity != null && (
                      <p className="text-xs text-muted-foreground">
                        {li.deliveredQuantity} delivered
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {p.timeline && p.timeline.length > 0 && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Clock className="h-4 w-4" /> Timeline
            </h2>
            <div className="space-y-3">
              {p.timeline.map((event, idx) => (
                <div
                  key={idx}
                  className="border-l-2 border-primary/30 pl-4 space-y-1"
                >
                  <p className="font-medium text-sm">{event.event}</p>
                  {event.description && (
                    <p className="text-xs text-muted-foreground">
                      {event.description}
                    </p>
                  )}
                  <p className="text-xs text-muted-foreground">
                    {formatDate(event.timestamp)}
                    {event.performedBy && ` · ${event.performedBy}`}
                  </p>
                </div>
              ))}
            </div>
          </Card>
        )}
      </main>

      <AlertDialog
        open={cancelDialogOpen}
        onOpenChange={(o) => !o && setCancelDialogOpen(false)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel this purchase order?</AlertDialogTitle>
            <AlertDialogDescription>
              This will close the PO. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-2 py-2">
            <label className="text-sm">Reason</label>
            <Textarea
              rows={3}
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Why are you cancelling?"
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep PO</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                cancelPO.mutate(cancelReason || "No reason provided");
                setCancelDialogOpen(false);
              }}
              disabled={cancelPO.isPending}
            >
              {cancelPO.isPending ? "Cancelling..." : "Cancel PO"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog
        open={confirmDialogOpen}
        onOpenChange={(o) => !o && setConfirmDialogOpen(false)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirm delivery?</AlertDialogTitle>
            <AlertDialogDescription>
              Mark this order as delivered. This confirms the goods were
              received.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Not yet</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                confirmDelivery.mutate();
                setConfirmDialogOpen(false);
              }}
              disabled={confirmDelivery.isPending}
            >
              {confirmDelivery.isPending ? "Confirming..." : "Confirm"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}