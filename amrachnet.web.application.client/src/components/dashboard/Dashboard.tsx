import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/api/apiClient";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { Building2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

interface InvoiceAnalytics {
  totalInvoices?: number;
  totalRevenue?: number;
  overdueCount?: number;
  [key: string]: unknown;
}

interface PendingCompany {
  id: number;
  name: string;
  ownerName?: string | null;
  verificationStatus: number;
}

interface PendingCompaniesResult {
  items: PendingCompany[];
  totalCount: number;
}

export default function Dashboard() {
  const { data, isLoading, isError } = useQuery<InvoiceAnalytics>({
    queryKey: ["invoice", "analytics"],
    queryFn: async () => {
      const res = await apiClient.get<InvoiceAnalytics>("/api/Invoice/analytics");
      return res.data;
    },
    retry: false,
  });

  // Fetch pending companies for verification widget
  const { data: pendingCompanies } = useQuery<PendingCompaniesResult>({
    queryKey: ["admin", "companies", "pending", "dashboard"],
    queryFn: async () => {
      const res = await apiClient.get<PendingCompaniesResult>(
        "/api/admin/companies/pending",
        { params: { page: 1, pageSize: 5 } } // show top 5
      );
      return res.data;
    },
    retry: false,
  });

  const metrics = [
    { label: "Total Invoices", value: data?.totalInvoices },
    { label: "Total Revenue", value: data?.totalRevenue },
    { label: "Overdue", value: data?.overdueCount },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      {isError && (
        <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
          Analytics unavailable — the endpoint may require a seller/buyer ID.
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map((m) => (
          <Card key={m.label} className="p-6">
            <div className="text-sm text-muted-foreground">{m.label}</div>
            {isLoading ? (
              <Skeleton className="mt-2 h-8 w-24" />
            ) : (
              <div className="text-2xl font-semibold">
                {m.value != null ? String(m.value) : "—"}
              </div>
            )}
          </Card>
        ))}
      </div>

      {/* Pending Company Verifications List */}
      {pendingCompanies && pendingCompanies.totalCount > 0 && (
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Building2 className="h-5 w-5 text-muted-foreground" />
              <h2 className="font-semibold">Pending Company Verifications</h2>
              <span className="text-xs bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                {pendingCompanies.totalCount}
              </span>
            </div>
            <Link to="/dashboard/supplier-verification">
              <Button variant="outline" size="sm">
                View all <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>

          <div className="divide-y">
            {pendingCompanies.items.map((c) => (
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
      )}
    </div>
  );
}