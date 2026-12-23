import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";

import {
  FileText, Send, ShoppingCart, TrendingUp, Star, Clock, Package,
  ShieldAlert, Ban, ThumbsDown, ArrowRight, RefreshCw, BarChart3,
} from "lucide-react";
import {
  adminService,
  type FunnelReport,
  type TopSupplier,
  type GrowthReport,
  type ConflictReport,
} from "@/api/adminService";
import { extractApiError } from "@/api/apiClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tabs, TabsContent, TabsList, TabsTrigger,
} from "@/components/ui/tabs";

export default function Reports() {
  const funnelQuery = useQuery({
    queryKey: ["admin", "reports", "funnel"],
    queryFn: () => adminService.getFunnel(),
  });
  const suppliersQuery = useQuery({
    queryKey: ["admin", "reports", "top-suppliers"],
    queryFn: () => adminService.getTopSuppliers(),
  });
  const growthQuery = useQuery({
    queryKey: ["admin", "reports", "growth", 30],
    queryFn: () => adminService.getGrowth(30),
  });
  const conflictsQuery = useQuery({
    queryKey: ["admin", "reports", "conflicts"],
    queryFn: () => adminService.getConflicts(),
  });

  const isLoading =
    funnelQuery.isLoading ||
    suppliersQuery.isLoading ||
    growthQuery.isLoading ||
    conflictsQuery.isLoading;

  const isError =
    funnelQuery.isError ||
    suppliersQuery.isError ||
    growthQuery.isError ||
    conflictsQuery.isError;

  const anyError =
    funnelQuery.error ||
    suppliersQuery.error ||
    growthQuery.error ||
    conflictsQuery.error;

  const refreshAll = () => {
    funnelQuery.refetch();
    suppliersQuery.refetch();
    growthQuery.refetch();
    conflictsQuery.refetch();
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Platform Reports</h1>
          <p className="text-sm text-muted-foreground">
            Transaction funnel, supplier performance, growth trends, and moderation signals.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={refreshAll} disabled={isLoading}>
          <RefreshCw className={`h-4 w-4 mr-1 ${isLoading ? "animate-spin" : ""}`} />
          Refresh
        </Button>
      </div>

      {isError && (
        <Card className="p-4 border-destructive/40 bg-destructive/5 text-destructive text-sm">
          Failed to load some reports: {extractApiError(anyError)}
        </Card>
      )}

      {/* ── Funnel ─────────────────────────────────────────────── */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          Transaction funnel
        </h2>
        <FunnelSection data={funnelQuery.data} loading={funnelQuery.isLoading} />
      </section>

      {/* ── Growth ─────────────────────────────────────────────── */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-2">
          User growth (last 30 days)
        </h2>
        <GrowthSection data={growthQuery.data} loading={growthQuery.isLoading} />
      </section>

      {/* ── Tabs: Top suppliers + Conflicts ────────────────────── */}
      <Tabs defaultValue="suppliers" className="space-y-4">
        <TabsList>
          <TabsTrigger value="suppliers">
            <Star className="h-4 w-4 mr-1" /> Top suppliers
          </TabsTrigger>
          <TabsTrigger value="conflicts">
            <ShieldAlert className="h-4 w-4 mr-1" /> Conflicts & flags
            {(conflictsQuery.data?.rejectedCompanies.length ?? 0) +
              (conflictsQuery.data?.blockedUsers.length ?? 0) > 0 && (
              <Badge variant="destructive" className="ml-2 h-5">
                {(conflictsQuery.data?.rejectedCompanies.length ?? 0) +
                  (conflictsQuery.data?.blockedUsers.length ?? 0)}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="suppliers">
          <SuppliersTable
            rows={suppliersQuery.data ?? []}
            loading={suppliersQuery.isLoading}
          />
        </TabsContent>

        <TabsContent value="conflicts">
          <ConflictsPanel
            data={conflictsQuery.data}
            loading={conflictsQuery.isLoading}
          />
        </TabsContent>
      </Tabs>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Funnel
// ─────────────────────────────────────────────────────────────────────────

function FunnelSection({
  data, loading,
}: { data?: FunnelReport; loading: boolean }) {
  if (loading || !data) {
    return (
      <div className="grid gap-4 md:grid-cols-4">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-32 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-4 md:grid-cols-4">
      <FunnelCard
        label="RFQs Submitted"
        value={data.rfqCount}
        icon={<FileText className="h-4 w-4" />}
        tone="blue"
      />
      <FunnelCard
        label="Quotes Received"
        value={data.quoteCount}
        icon={<Send className="h-4 w-4" />}
        conversion={data.rfqToQuoteRate}
        conversionLabel="of RFQs"
        tone="amber"
      />
      <FunnelCard
        label="Purchase Orders"
        value={data.orderCount}
        icon={<ShoppingCart className="h-4 w-4" />}
        conversion={data.quoteToOrderRate}
        conversionLabel="of quotes"
        tone="green"
      />
      <FunnelCard
        label="Overall conversion"
        value={`${(data.rfqToQuoteRate * data.quoteToOrderRate * 100).toFixed(1)}%`}
        icon={<TrendingUp className="h-4 w-4" />}
        tone="purple"
        hint="RFQ → PO"
      />
    </div>
  );
}

function FunnelCard({
  label, value, icon, conversion, conversionLabel, tone, hint,
}: {
  label: string;
  value: number | string;
  icon: React.ReactNode;
  conversion?: number;
  conversionLabel?: string;
  tone?: "blue" | "amber" | "green" | "purple";
  hint?: string;
}) {
  const toneBorder = {
    blue: "border-blue-500/30",
    amber: "border-amber-500/30",
    green: "border-green-500/30",
    purple: "border-purple-500/30",
  }[tone ?? "blue"];

  return (
    <Card className={`p-5 ${toneBorder}`}>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{label}</span>
        {icon}
      </div>
      <div className="text-3xl font-semibold mt-1">
        {typeof value === "number" ? value.toLocaleString() : value}
      </div>
      {conversion != null && (
        <div className="text-xs text-muted-foreground mt-2">
          <span className="font-medium text-foreground">
            {(conversion * 100).toFixed(1)}%
          </span>{" "}
          {conversionLabel}
        </div>
      )}
      {hint && <div className="text-xs text-muted-foreground mt-1">{hint}</div>}
    </Card>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Growth mini bar chart
// ─────────────────────────────────────────────────────────────────────────

function GrowthSection({
  data, loading,
}: { data?: GrowthReport; loading: boolean }) {
  if (loading || !data) {
    return <Skeleton className="h-48 w-full" />;
  }

  const maxCount = Math.max(1, ...data.perDay.map((d) => d.count));

  // Build a full 30-day timeline (fill gaps with 0)
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days: { date: Date; count: number }[] = [];
  for (let i = data.days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(d.getDate() - i);
    const iso = d.toISOString().split("T")[0];
    const match = data.perDay.find((p) => p.date.startsWith(iso));
    days.push({ date: d, count: match?.count ?? 0 });
  }

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-3xl font-semibold">{data.totalNew.toLocaleString()}</div>
          <div className="text-sm text-muted-foreground">
            new users in the last {data.days} days
          </div>
        </div>
        <BarChart3 className="h-6 w-6 text-muted-foreground" />
      </div>

      <div className="flex items-end gap-[3px] h-32">
        {days.map((d, idx) => {
          const heightPct = (d.count / maxCount) * 100;
          return (
            <div
              key={idx}
              className="flex-1 bg-primary/70 hover:bg-primary rounded-t transition-colors"
              style={{ height: `${Math.max(2, heightPct)}%` }}
              title={`${d.date.toLocaleDateString()} — ${d.count} users`}
            />
          );
        })}
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{days[0]?.date.toLocaleDateString()}</span>
        <span>{days[days.length - 1]?.date.toLocaleDateString()}</span>
      </div>
    </Card>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Top suppliers table
// ─────────────────────────────────────────────────────────────────────────

function SuppliersTable({
  rows, loading,
}: { rows: TopSupplier[]; loading: boolean }) {
  if (loading) return <Skeleton className="h-64 w-full" />;

  if (rows.length === 0) {
    return (
      <Card className="p-8 text-center text-muted-foreground">
        No verified suppliers yet.
      </Card>
    );
  }

  return (
    <Card>
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-12">#</TableHead>
            <TableHead>Supplier</TableHead>
            <TableHead className="text-right">Orders</TableHead>
            <TableHead className="text-right">Rating</TableHead>
            <TableHead className="text-right">Products</TableHead>
            <TableHead className="text-right">Response</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((s, idx) => (
            <TableRow key={s.companyId}>
              <TableCell className="text-muted-foreground">{idx + 1}</TableCell>
              <TableCell>
                <div className="font-medium">{s.name}</div>
                {s.ownerName && (
                  <div className="text-xs text-muted-foreground">Owner: {s.ownerName}</div>
                )}
              </TableCell>
              <TableCell className="text-right font-medium">
                {s.orderCount}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  <span>{s.rating.toFixed(1)}</span>
                  <span className="text-xs text-muted-foreground">
                    ({s.totalReviews})
                  </span>
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Package className="h-3.5 w-3.5 text-muted-foreground" />
                  {s.productCount}
                </div>
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  <Clock className="h-3.5 w-3.5 text-muted-foreground" />
                  {s.responseTimeHours}h
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}

// ─────────────────────────────────────────────────────────────────────────
// Conflicts panel
// ─────────────────────────────────────────────────────────────────────────

function ConflictsPanel({
  data, loading,
}: { data?: ConflictReport; loading: boolean }) {
  if (loading || !data) return <Skeleton className="h-64 w-full" />;

  const hasAny =
    data.rejectedCompanies.length > 0 ||
    data.blockedUsers.length > 0 ||
    data.lowRatedReviews > 0;

  return (
    <div className="space-y-4">
      {!hasAny && (
        <Card className="p-8 text-center text-muted-foreground">
          No conflicts or flags to report. Everything looks healthy.
        </Card>
      )}

      {data.rejectedCompanies.length > 0 && (
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 text-red-600" />
              <h3 className="font-semibold">Rejected companies</h3>
              <Badge variant="destructive">{data.rejectedCompanies.length}</Badge>
            </div>
            <Link to="/dashboard/supplier-verification">
              <Button size="sm" variant="outline">
                Manage <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="divide-y">
            {data.rejectedCompanies.map((c) => (
              <div key={c.id} className="py-2 flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="font-medium">{c.name}</div>
                  {c.ownerName && (
                    <div className="text-xs text-muted-foreground">
                      Owner: {c.ownerName}
                    </div>
                  )}
                  {c.verificationNotes && (
                    <div className="text-xs text-muted-foreground mt-1">
                      Reason: {c.verificationNotes}
                    </div>
                  )}
                </div>
                <Badge variant="destructive">Rejected</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {data.blockedUsers.length > 0 && (
        <Card className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Ban className="h-5 w-5 text-red-600" />
              <h3 className="font-semibold">Blocked users</h3>
              <Badge variant="destructive">{data.blockedUsers.length}</Badge>
            </div>
            <Link to="/dashboard/users">
              <Button size="sm" variant="outline">
                Manage <ArrowRight className="h-3 w-3 ml-1" />
              </Button>
            </Link>
          </div>
          <div className="divide-y">
            {data.blockedUsers.map((u) => (
              <div key={u.id} className="py-2 flex items-center justify-between gap-3">
                <div>
                  <div className="font-medium">
                    {u.firstName} {u.lastName}
                  </div>
                  <div className="text-sm text-muted-foreground">{u.email}</div>
                </div>
                <Badge variant="destructive">Blocked</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {data.lowRatedReviews > 0 && (
        <Card className="p-5">
          <div className="flex items-center gap-2 mb-2">
            <ThumbsDown className="h-5 w-5 text-amber-600" />
            <h3 className="font-semibold">Low-rated reviews</h3>
            <Badge variant="secondary">{data.lowRatedReviews}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {data.lowRatedReviews} review{data.lowRatedReviews === 1 ? "" : "s"} with a rating of 2 stars or lower.
            Consider reviewing the corresponding suppliers for quality issues.
          </p>
        </Card>
      )}
    </div>
  );
}