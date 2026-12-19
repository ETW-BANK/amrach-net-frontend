import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import CreatePOFromQuoteDialog from "@/components/purchase-orders/CreatePOFromQuoteDialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useAuth } from "@/context/AuthContext";
import {
  useRFQ,
  useRFQQuotes,
  useAwardRFQ,
  useCancelRFQ,
} from "@/hooks/useRFQ";
import {
  RFQ_STATUS,
  RFQ_STATUS_LABEL,
  QUOTE_STATUS,
  QUOTE_STATUS_LABEL,
  type RFQStatusValue,
  type QuoteStatusValue,
} from "@/api/rfqService";
import {
  ArrowLeft, Award, XCircle, BarChart3, MessageSquare, FileText, Clock,
} from "lucide-react";
import QuoteSubmitDialog from "@/components/rfq/QuoteSubmitDialog";
import { hasRole } from "@/lib/roles";

function formatDate(iso?: string): string {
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

export default function RFQDetail() {
  const { id } = useParams<{ id: string }>();
  const rfqId = Number(id);
  const { user } = useAuth();

  const rfq = useRFQ(rfqId);
  const quotes = useRFQQuotes(rfqId);
  const awardRFQ = useAwardRFQ(rfqId);
  const cancelRFQ = useCancelRFQ(rfqId);

  const [createPODialog, setCreatePODialog] = useState<{
    quote: any;
  } | null>(null);

  const [quoteDialogOpen, setQuoteDialogOpen] = useState(false);
  const [cancelDialogOpen, setCancelDialogOpen] = useState(false);
  const [cancelReason, setCancelReason] = useState("");
  const [awardDialog, setAwardDialog] = useState<{
    quoteId: number;
    supplierName: string;
  } | null>(null);
  const [awardMessage, setAwardMessage] = useState("");

  // ---- Role checks ----
  const hasSupplierRole =
    user?.roles?.includes("Supplier") || user?.roles?.includes("Hybrid");
  const isAdmin = hasRole(user, "Admin");

  // Buyer check: RFQ.buyerId is a COMPANY id, and user.companyId is the
  // current user's company id. Compare those — NOT user.id (user id).
  const isBuyer =
    user?.companyId != null && rfq.data?.buyerId === user.companyId;
  const isSupplier = hasSupplierRole && !isBuyer;

  const status = rfq.data?.status as RFQStatusValue | undefined;
  const quoteList = quotes.data ?? [];

  // The current supplier's own quote (if any). Matched by supplierId (company id).
  const myQuote = quoteList.find((q) => q.supplierId === user?.companyId);

  const canSubmitQuote =
    isSupplier &&
    status !== undefined &&
    (status === RFQ_STATUS.Open || status === RFQ_STATUS.Quoted) &&
    !myQuote;

  const canAward =
    isBuyer &&
    status !== undefined &&
    (status === RFQ_STATUS.Quoted || status === RFQ_STATUS.Open) &&
    quoteList.length > 0;

  const canCancel =
    isBuyer &&
    status !== undefined &&
    (status === RFQ_STATUS.Draft ||
      status === RFQ_STATUS.Published ||
      status === RFQ_STATUS.Open ||
      status === RFQ_STATUS.Quoted);

  // Can the buyer create a PO? Only after the RFQ is awarded.
  const canCreatePO = isBuyer && status === RFQ_STATUS.Awarded;

  // Filter quotes for supplier privacy — suppliers see only their own.
  const visibleQuotes = quoteList.filter((q) => {
    if (isBuyer || isAdmin) return true;
    if (isSupplier) return q.supplierId === user?.companyId;
    return false;
  });

  if (rfq.isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center gap-3">
            <BrandLogo />
            <Link to="/rfq">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-1" /> RFQs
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

  if (rfq.isError || !rfq.data) {
    return (
      <div className="min-h-screen bg-background">
        <header className="border-b bg-card">
          <div className="container mx-auto px-4 py-4 flex items-center gap-3">
            <BrandLogo />
            <Link to="/rfq">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-1" /> RFQs
              </Button>
            </Link>
          </div>
        </header>
        <main className="container mx-auto px-4 py-8">
          <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
            Failed to load RFQ: {(rfq.error as Error)?.message ?? "Not found"}
          </div>
        </main>
      </div>
    );
  }

  const r = rfq.data;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <BrandLogo />
          <Link to="/rfq">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" /> RFQs
            </Button>
          </Link>
          <span className="font-semibold truncate">
            {r.title || r.rfqNumber}
          </span>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 flex-wrap">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl font-semibold">
                {r.title || "Untitled RFQ"}
              </h1>
              <Badge variant="secondary" className="text-xs">
                {RFQ_STATUS_LABEL[status as RFQStatusValue] ?? "Unknown"}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground">{r.rfqNumber}</p>
          </div>

          <div className="flex gap-2 flex-wrap">
            {canSubmitQuote && (
              <Button onClick={() => setQuoteDialogOpen(true)}>
                <FileText className="h-4 w-4 mr-1" /> Submit Quote
              </Button>
            )}
            {canAward && (
              <Link to={`/rfq/${rfqId}/compare`}>
                <Button variant="outline">
                  <BarChart3 className="h-4 w-4 mr-1" /> Compare quotes
                </Button>
              </Link>
            )}
            {canCancel && (
              <Button
                variant="outline"
                onClick={() => setCancelDialogOpen(true)}
              >
                <XCircle className="h-4 w-4 mr-1" /> Cancel RFQ
              </Button>
            )}
          </div>
        </div>

        {/* Metadata */}
        <Card className="p-6 space-y-4">
          {r.description && (
            <div>
              <p className="text-sm text-muted-foreground">Description</p>
              <p className="text-sm mt-1 whitespace-pre-wrap">{r.description}</p>
            </div>
          )}

          <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
            <div>
              <p className="text-muted-foreground">Buyer</p>
              <p className="font-medium">{r.buyerName ?? "—"}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Needed by</p>
              <p className="font-medium">{formatDate(r.neededByDate)}</p>
            </div>
            <div>
              <p className="text-muted-foreground">Created</p>
              <p className="font-medium">{formatDate(r.createdAt)}</p>
            </div>
          </div>
        </Card>

        {/* Line items */}
        {r.lineItems && r.lineItems.length > 0 && (
          <Card className="p-6">
            <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <FileText className="h-4 w-4" />
              Line items ({r.lineItems.length})
            </h2>
            <div className="space-y-3">
              {r.lineItems.map((li, idx) => (
                <div
                  key={li.id ?? idx}
                  className="border border-border rounded-md p-3 flex justify-between gap-4"
                >
                  <div className="min-w-0">
                    <p className="font-medium truncate">
                      {li.productName ?? "Unknown product"}
                      {li.variantName ? ` — ${li.variantName}` : ""}
                    </p>
                    {li.specifications && (
                      <p className="text-sm text-muted-foreground mt-1">
                        {li.specifications}
                      </p>
                    )}
                  </div>
                  <div className="text-right whitespace-nowrap">
                    <p className="font-semibold">{li.quantity} units</p>
                    {li.targetPrice != null && (
                      <p className="text-xs text-muted-foreground">
                        Target: {formatCurrency(li.targetPrice)}
                      </p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Quotes */}
        <Card className="p-6">
          <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Quotes ({visibleQuotes.length})
          </h2>

          {quotes.isLoading ? (
            <Skeleton className="h-32 w-full" />
          ) : visibleQuotes.length === 0 ? (
            <div className="text-center py-8 space-y-2">
              <Clock className="h-8 w-8 text-muted-foreground mx-auto" />
              <p className="text-sm text-muted-foreground">
                {isSupplier
                  ? "You haven't submitted a quote yet. Click 'Submit Quote' above to respond."
                  : "No quotes yet. Suppliers will submit quotes once they review your RFQ."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {visibleQuotes.map((q) => {
                const qStatus = q.status as QuoteStatusValue | undefined;
              const isWinner =
  (qStatus === QUOTE_STATUS.Accepted) ||
  (status === RFQ_STATUS.Awarded &&
    r.awardedToSupplierName != null &&
    r.awardedToSupplierName === q.supplierName);
                return (
                  <div
                    key={q.id}
                    className={`border rounded-md p-4 flex justify-between gap-4 ${
                      isWinner
                        ? "border-success bg-success/5"
                        : "border-border"
                    }`}
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="font-medium truncate">
                          {q.supplierName ?? "Unknown supplier"}
                        </p>
                        {isWinner && (
                          <Badge className="bg-success text-success-foreground text-xs">
                            <Award className="h-3 w-3 mr-1" />
                            Awarded
                          </Badge>
                        )}
                        {!isWinner && qStatus && (
                          <Badge variant="secondary" className="text-xs">
                            {QUOTE_STATUS_LABEL[qStatus] ?? "Unknown"}
                          </Badge>
                        )}
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {q.quoteNumber} · Valid until {formatDate(q.validityDate)}
                      </p>
                      {q.notes && (
                        <p className="text-sm text-muted-foreground mt-1">
                          {q.notes}
                        </p>
                      )}
                    </div>

                    <div className="text-right whitespace-nowrap flex flex-col items-end gap-2">
                      <p className="text-lg font-semibold text-primary">
                        {formatCurrency(q.totalAmount)}
                      </p>
                      {canAward && !isWinner && q.id && (
                        <Button
                          size="sm"
                          onClick={() =>
                            setAwardDialog({
                              quoteId: q.id!,
                              supplierName: q.supplierName ?? "this supplier",
                            })
                          }
                        >
                          <Award className="h-3 w-3 mr-1" /> Award
                        </Button>
                      )}
                      {canCreatePO && isWinner && q.id && (
                        <Button
                          size="sm"
                          onClick={() => setCreatePODialog({ quote: q })}
                        >
                          <FileText className="h-3 w-3 mr-1" /> Create Purchase Order
                        </Button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </Card>
      </main>

      {/* Cancel dialog */}
      <AlertDialog
        open={cancelDialogOpen}
        onOpenChange={(o) => !o && setCancelDialogOpen(false)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancel this RFQ?</AlertDialogTitle>
            <AlertDialogDescription>
              This will close the RFQ. Suppliers will no longer be able to
              submit quotes.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-2 py-2">
            <label className="text-sm">Reason (optional)</label>
            <Textarea
              rows={3}
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              placeholder="Why are you cancelling?"
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Keep RFQ</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                cancelRFQ.mutate(cancelReason || "No reason provided");
                setCancelDialogOpen(false);
              }}
              disabled={cancelRFQ.isPending}
            >
              {cancelRFQ.isPending ? "Cancelling..." : "Cancel RFQ"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Award dialog */}
      <AlertDialog
        open={!!awardDialog}
        onOpenChange={(o) => !o && setAwardDialog(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>
              Award RFQ to {awardDialog?.supplierName}?
            </AlertDialogTitle>
            <AlertDialogDescription>
              This supplier will be notified and the RFQ will be marked as
              awarded. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="space-y-2 py-2">
            <label className="text-sm">Message (optional)</label>
            <Textarea
              rows={3}
              value={awardMessage}
              onChange={(e) => setAwardMessage(e.target.value)}
              placeholder="Add a note for the supplier..."
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => {
                if (!awardDialog) return;
                awardRFQ.mutate({
                  rfqId,
                  quoteId: awardDialog.quoteId,
                  awardMessage: awardMessage || undefined,
                });
                setAwardDialog(null);
                setAwardMessage("");
              }}
              disabled={awardRFQ.isPending}
            >
              {awardRFQ.isPending ? "Awarding..." : "Award"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Quote submit dialog */}
      <QuoteSubmitDialog
        open={quoteDialogOpen}
        onOpenChange={setQuoteDialogOpen}
        rfq={r}
      />

      {/* Create PO dialog — rendered when buyer clicks "Create Purchase Order" */}
      {createPODialog && (
        <CreatePOFromQuoteDialog
          open={!!createPODialog}
          onOpenChange={(o) => !o && setCreatePODialog(null)}
          quote={createPODialog.quote}
        />
      )}
    </div>
  );
}