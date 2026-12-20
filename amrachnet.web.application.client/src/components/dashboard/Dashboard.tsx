import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { apiClient } from "@/api/apiClient";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import {
  Users, UserCheck, Building2, Package, ShoppingCart, FileText,
  AlertCircle, Clock, ShieldAlert, ArrowRight, ShieldX,
} from "lucide-react";

interface DashboardStats {
  totalUsers: number;
  totalBuyers: number;
  totalSuppliers: number;
  totalAdmins: number;
  blockedUsers: number;
  newUsersToday: number;
  newUsersThisWeek: number;
  newUsersThisMonth: number;

  totalCompanies: number;
  totalProducts: number;
  totalCategories: number;
  totalOrders: number;
  totalRFQs: number;
  totalQuotes: number;

  pendingCompanies: number;
  verifiedCompanies: number;
  rejectedCompanies: number;
  activeProducts: number;
  overdueInvoices: number;
}

export default function Dashboard() {
  const { data: s, isLoading, isError } = useQuery<DashboardStats>({
    queryKey: ["admin", "dashboard", "stats"],
    queryFn: async () => {
      const res = await apiClient.get<DashboardStats>("/api/admin/dashboard");
      return res.data;
    },
    retry: false,
    refetchInterval: 60_000,
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
        <p className="text-sm text-muted-foreground">
          Platform overview, moderation queues, and transaction health.
        </p>
      </div>

      {isError && (
        <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
          Failed to load dashboard stats. Check that you have admin access.
        </div>
      )}

      {/* ── Platform Health ─────────────────────────────────────────── */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
          Platform health
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Total Users"
            value={s?.totalUsers}
            icon={<Users className="h-4 w-4" />}
            sub={`${s?.newUsersToday ?? 0} new today`}
            loading={isLoading}
          />
          <StatCard
            label="Suppliers"
            value={s?.totalSuppliers}
            icon={<Building2 className="h-4 w-4" />}
            sub={`${s?.verifiedCompanies ?? 0} verified companies`}
            loading={isLoading}
          />
          <StatCard
            label="Buyers"
            value={s?.totalBuyers}
            icon={<UserCheck className="h-4 w-4" />}
            sub={`${s?.newUsersThisWeek ?? 0} this week`}
            loading={isLoading}
          />
          <StatCard
            label="Companies"
            value={s?.totalCompanies}
            icon={<Building2 className="h-4 w-4" />}
            sub={`${s?.pendingCompanies ?? 0} pending`}
            loading={isLoading}
            highlight={(s?.pendingCompanies ?? 0) > 0 ? "amber" : undefined}
          />
        </div>
      </section>

      {/* ── Moderation Queue ─────────────────────────────────────────── */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
          Moderation queue
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Pending Verifications"
            value={s?.pendingCompanies}
            icon={<Clock className="h-4 w-4" />}
            loading={isLoading}
            highlight={(s?.pendingCompanies ?? 0) > 0 ? "amber" : undefined}
            action={
              (s?.pendingCompanies ?? 0) > 0 && (
                <Link to="/dashboard/supplier-verification">
                  <Button size="sm" variant="outline" className="mt-2 w-full">
                    Review now <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </Link>
              )
            }
          />
          <StatCard
            label="Rejected Companies"
            value={s?.rejectedCompanies}
            icon={<ShieldX className="h-4 w-4" />}
            loading={isLoading}
            action={
              <Link to="/dashboard/supplier-verification">
                <Button size="sm" variant="ghost" className="mt-2 w-full">
                  View rejected
                </Button>
              </Link>
            }
          />
          <StatCard
            label="Blocked Users"
            value={s?.blockedUsers}
            icon={<ShieldAlert className="h-4 w-4" />}
            loading={isLoading}
            action={
              <Link to="/dashboard/users">
                <Button size="sm" variant="ghost" className="mt-2 w-full">
                  Manage users
                </Button>
              </Link>
            }
          />
          <StatCard
            label="Overdue Invoices"
            value={s?.overdueInvoices}
            icon={<AlertCircle className="h-4 w-4" />}
            loading={isLoading}
            highlight={(s?.overdueInvoices ?? 0) > 0 ? "red" : undefined}
            sub="Platform-wide payment health"
          />
        </div>
      </section>

      {/* ── Transaction Activity ─────────────────────────────────────── */}
      <section>
        <h2 className="text-sm font-semibold text-muted-foreground mb-2 uppercase tracking-wide">
          Transaction activity
        </h2>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Active Products"
            value={s?.activeProducts}
            icon={<Package className="h-4 w-4" />}
            sub={`${s?.totalProducts ?? 0} total`}
            loading={isLoading}
          />
          <StatCard
            label="RFQs"
            value={s?.totalRFQs}
            icon={<FileText className="h-4 w-4" />}
            loading={isLoading}
          />
          <StatCard
            label="Quotes"
            value={s?.totalQuotes}
            icon={<FileText className="h-4 w-4" />}
            loading={isLoading}
            sub={
              s && s.totalRFQs > 0
                ? `${((s.totalQuotes / s.totalRFQs) * 100).toFixed(0)}% per RFQ`
                : undefined
            }
          />
          <StatCard
            label="Purchase Orders"
            value={s?.totalOrders}
            icon={<ShoppingCart className="h-4 w-4" />}
            loading={isLoading}
            sub={
              s && s.totalQuotes > 0
                ? `${((s.totalOrders / s.totalQuotes) * 100).toFixed(0)}% quote conversion`
                : undefined
            }
          />
        </div>
      </section>

      {/* ── Pending Verifications Widget ─────────────────────────────── */}
      <PendingVerificationsWidget />
    </div>
  );
}

// ── Reusable card ──────────────────────────────────────────────────────
function StatCard({
  label, value, icon, sub, loading, action, highlight,
}: {
  label: string;
  value?: number;
  icon?: React.ReactNode;
  sub?: string;
  loading?: boolean;
  action?: React.ReactNode;
  highlight?: "amber" | "red";
}) {
  const border =
    highlight === "amber" ? "border-amber-400/60 bg-amber-50/30 dark:bg-amber-950/20"
    : highlight === "red" ? "border-red-400/60 bg-red-50/30 dark:bg-red-950/20"
    : "";

  return (
    <Card className={`p-5 ${border}`}>
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{label}</span>
        {icon}
      </div>
      {loading ? (
        <Skeleton className="mt-2 h-8 w-20" />
      ) : (
        <div className="text-2xl font-semibold mt-1">
          {value != null ? value.toLocaleString() : "—"}
        </div>
      )}
      {sub && <div className="text-xs text-muted-foreground mt-1">{sub}</div>}
      {action}
    </Card>
  );
}

// ── Pending verifications widget (from earlier work) ──────────────────
function PendingVerificationsWidget() {
  const { data } = useQuery({
    queryKey: ["admin", "companies", "pending", "dashboard"],
    queryFn: async () => {
      const res = await apiClient.get<{
        items: { id: number; name: string; ownerName?: string | null }[];
        totalCount: number;
      }>("/api/admin/companies/pending", { params: { page: 1, pageSize: 5 } });
      return res.data;
    },
    retry: false,
  });

  if (!data || data.totalCount === 0) return null;

  return (
    <Card className="p-6 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-amber-600" />
          <h2 className="font-semibold">Pending Company Verifications</h2>
          <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
            {data.totalCount}
          </span>
        </div>
        <Link to="/dashboard/supplier-verification">
          <Button variant="outline" size="sm">
            View all <ArrowRight className="h-4 w-4 ml-1" />
          </Button>
        </Link>
      </div>

      <div className="divide-y">
        {data.items.map((c) => (
          <div key={c.id} className="py-2 flex items-center justify-between">
            <div>
              <div className="font-medium text-sm">{c.name}</div>
              <div className="text-xs text-muted-foreground">
                Owner: {c.ownerName ?? "—"}
              </div>
            </div>
            <Link to="/dashboard/supplier-verification">
              <Button size="sm" variant="secondary">Review</Button>
            </Link>
          </div>
        ))}
      </div>
    </Card>
  );
}