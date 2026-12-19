import { useState } from "react";
import { Link } from "react-router-dom";
import { Skeleton } from "@/components/ui/skeleton";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useAuth } from "@/context/AuthContext";
import { useBuyerRFQs, useOpenRFQs } from "@/hooks/useRFQ";
import {
  RFQ_STATUS,
  RFQ_STATUS_LABEL,
  type RFQStatusValue,
} from "@/api/rfqService";
import { ArrowLeft, Plus, FileText, Clock, MessageSquare } from "lucide-react";

const STATUS_COLOR: Record<RFQStatusValue, string> = {
  [RFQ_STATUS.Draft]: "bg-muted text-muted-foreground",
  [RFQ_STATUS.Published]: "bg-info/10 text-info",
  [RFQ_STATUS.Closed]: "bg-muted text-muted-foreground",
  [RFQ_STATUS.Cancelled]: "bg-destructive/10 text-destructive",
  [RFQ_STATUS.Expired]: "bg-muted text-muted-foreground",
  [RFQ_STATUS.Open]: "bg-primary/10 text-primary",
  [RFQ_STATUS.Awarded]: "bg-success/10 text-success",
  [RFQ_STATUS.Quoted]: "bg-info/10 text-info",
  [RFQ_STATUS.Completed]: "bg-success/10 text-success",
};

function StatusBadge({ status }: { status?: number }) {
  if (!status) return null;
  const label = RFQ_STATUS_LABEL[status as RFQStatusValue] ?? "Unknown";
  const color = STATUS_COLOR[status as RFQStatusValue] ?? "bg-muted";
  return (
    <Badge className={`${color} text-xs`} variant="secondary">
      {label}
    </Badge>
  );
}

function formatDate(iso?: string): string {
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

export default function RFQList() {
  const { user } = useAuth();
const buyerId = user?.companyId ?? user?.id;
  const hasSupplierRole =
    user?.roles?.includes("Supplier") || user?.roles?.includes("Hybrid");
  const hasBuyerRole =
    user?.roles?.includes("Buyer") || user?.roles?.includes("Hybrid");

  const [tab, setTab] = useState<string>(
    hasBuyerRole ? "mine" : "open"
  );

  const mine = useBuyerRFQs(buyerId);
  const open = useOpenRFQs();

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
          <span className="font-semibold">Requests for Quotation</span>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-semibold">RFQs</h1>
          {hasBuyerRole && (
            <Link to="/rfq/new">
              <Button>
                <Plus className="h-4 w-4 mr-1" /> Create RFQ
              </Button>
            </Link>
          )}
        </div>

        <Tabs value={tab} onValueChange={setTab}>
          <TabsList>
            {hasBuyerRole && (
              <TabsTrigger value="mine">
                My RFQs
                {mine.data && mine.data.length > 0 && (
                  <span className="ml-1 text-xs">({mine.data.length})</span>
                )}
              </TabsTrigger>
            )}
            <TabsTrigger value="open">
              Open RFQs
              {open.data && open.data.length > 0 && (
                <span className="ml-1 text-xs">({open.data.length})</span>
              )}
            </TabsTrigger>
          </TabsList>

          {hasBuyerRole && (
            <TabsContent value="mine" className="mt-4">
              <RFQListBody
                query={mine}
                emptyText="You haven't created any RFQs yet."
                emptyAction={
                  <Link to="/rfq/new">
                    <Button>Create your first RFQ</Button>
                  </Link>
                }
              />
            </TabsContent>
          )}

          <TabsContent value="open" className="mt-4">
            <RFQListBody
              query={open}
              emptyText={
                hasSupplierRole
                  ? "No open RFQs right now. Check back soon."
                  : "No open RFQs available."
              }
            />
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

interface RFQListBodyProps {
  query: ReturnType<typeof useBuyerRFQs>;
  emptyText: string;
  emptyAction?: React.ReactNode;
}

function RFQListBody({ query, emptyText, emptyAction }: RFQListBodyProps) {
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
        Failed to load RFQs: {(error as Error)?.message ?? "Unknown error"}
      </div>
    );
  }

  const rfqs = data ?? [];

  if (rfqs.length === 0) {
    return (
      <Card className="p-12 text-center space-y-4">
        <FileText className="h-12 w-12 text-muted-foreground mx-auto" />
        <p className="text-muted-foreground">{emptyText}</p>
        {emptyAction}
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {rfqs.map((rfq) => (
        <Link
          key={rfq.id}
          to={`/rfq/${rfq.id}`}
          className="block hover:no-underline"
        >
          <Card className="p-4 h-full hover:shadow-card-hover transition-shadow space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <h3 className="font-semibold text-foreground truncate">
                  {rfq.title || "Untitled RFQ"}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {rfq.rfqNumber}
                </p>
              </div>
              <StatusBadge status={rfq.status} />
            </div>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <FileText className="h-3 w-3" />
                {rfq.lineItemCount ?? 0} item
                {(rfq.lineItemCount ?? 0) === 1 ? "" : "s"}
              </span>
              <span className="flex items-center gap-1">
                <MessageSquare className="h-3 w-3" />
                {rfq.quoteCount ?? 0} quote
                {(rfq.quoteCount ?? 0) === 1 ? "" : "s"}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                Due {formatDate(rfq.neededByDate)}
              </span>
            </div>

            {rfq.buyerName && (
              <p className="text-xs text-muted-foreground">
                Buyer: {rfq.buyerName}
              </p>
            )}
          </Card>
        </Link>
      ))}
    </div>
  );
}