import { useQuery } from "@tanstack/react-query";
import { apiClient } from "@/api/apiClient";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

interface InvoiceAnalytics {
  totalInvoices?: number;
  totalRevenue?: number;
  overdueCount?: number;
  [key: string]: unknown;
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
    </div>
  );
}