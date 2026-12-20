import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import {
  CheckCircle,
  XCircle,
  Search,
  RefreshCw,
  Building2,
  User as UserIcon,
  MapPin,
  ExternalLink,
  AlertTriangle,
  ShieldCheck,
  Clock,
  ShieldX,
} from "lucide-react";
import { adminService, type PendingCompanyItem } from "@/api/adminService";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const STATUS_NAMES: Record<number, string> = {
  0: "Registered",
  1: "Under Review",
  2: "Verified",
  3: "Approved",
  4: "Preferred",
  5: "Suspended",
  6: "Rejected",
};

const STATUS_STYLES: Record<number, string> = {
  1: "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-400",
  2: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  3: "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400",
  4: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400",
  5: "bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-400",
  6: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400",
};

type TabKey = "pending" | "verified" | "rejected" | "all";

export default function AdminCompanies() {
  const queryClient = useQueryClient();
  const [tab, setTab] = useState<TabKey>("pending");
  const [search, setSearch] = useState("");
  const [rejecting, setRejecting] = useState<PendingCompanyItem | null>(null);
  const [rejectReason, setRejectReason] = useState("");

  // Map tab -> VerificationStatus filter (undefined = all)
  const statusByTab: Record<TabKey, number | undefined> = {
    pending: 1,    // UnderReview
    verified: 2,   // Verified
    rejected: 6,   // Rejected
    all: undefined,
  };

  const companiesQuery = useQuery({
    queryKey: ["admin", "companies", tab],
    queryFn: () =>
      tab === "pending"
        ? adminService.listPendingCompanies(1, 200)
        : adminService.listAllCompanies({
            status: statusByTab[tab],
            page: 1,
            pageSize: 200,
          }),
  });

  const verifyMutation = useMutation({
    mutationFn: (id: number) => adminService.verifyCompany(id, "Verified by admin"),
    onSuccess: () => {
      toast.success("Company verified — its products are now live");
      queryClient.invalidateQueries({ queryKey: ["admin", "companies"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  const rejectMutation = useMutation({
    mutationFn: ({ id, reason }: { id: number; reason: string }) =>
      adminService.rejectCompany(id, reason),
    onSuccess: () => {
      toast.success("Company rejected");
      setRejecting(null);
      setRejectReason("");
      queryClient.invalidateQueries({ queryKey: ["admin", "companies"] });
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  const items = companiesQuery.data?.items ?? [];
  const filtered = search
    ? items.filter((c) =>
        `${c.name} ${c.ownerName ?? ""} ${c.tin ?? ""}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : items;

  const tabs: { key: TabKey; label: string; icon: React.ReactNode }[] = [
    { key: "pending", label: "Pending", icon: <Clock className="h-4 w-4" /> },
    { key: "verified", label: "Verified", icon: <ShieldCheck className="h-4 w-4" /> },
    { key: "rejected", label: "Rejected", icon: <ShieldX className="h-4 w-4" /> },
    { key: "all", label: "All Companies", icon: <Building2 className="h-4 w-4" /> },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div>
          <h1 className="text-2xl font-semibold">Companies</h1>
          <p className="text-sm text-muted-foreground">
            Verify pending registrations, and review all approved or rejected companies.
          </p>
        </div>

        <div className="flex gap-2">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search name, owner, TIN…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9"
            />
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() =>
              queryClient.invalidateQueries({ queryKey: ["admin", "companies", tab] })
            }
            disabled={companiesQuery.isFetching}
          >
            <RefreshCw
              className={`h-4 w-4 mr-1 ${companiesQuery.isFetching ? "animate-spin" : ""}`}
            />
            Refresh
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 border-b">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-1.5 px-4 py-2 text-sm font-medium border-b-2 transition-colors -mb-px ${
              tab === t.key
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </div>

      {companiesQuery.isLoading ? (
        <Card className="p-6 text-muted-foreground">Loading…</Card>
      ) : companiesQuery.isError ? (
        <Card className="p-6 text-destructive">
          Failed to load: {extractApiError(companiesQuery.error)}
        </Card>
      ) : filtered.length === 0 ? (
        <Card className="p-8 text-center text-muted-foreground">
          {items.length === 0
            ? `No companies in "${tabs.find((t) => t.key === tab)?.label}".`
            : "No companies match your search."}
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((company) => {
            const etradeUrl = company.tin
              ? `https://etrade.gov.et/business-license-checker?tin=${encodeURIComponent(
                  company.tin
                )}${
                  company.businessLicenseNumber
                    ? `&licenseNo=${encodeURIComponent(company.businessLicenseNumber)}`
                    : ""
                }`
              : "https://etrade.gov.et/business-license-checker";

            const isPending = company.verificationStatus === 1;

            return (
              <Card key={company.id} className="p-4">
                <div className="flex justify-between gap-4">
                  <div className="space-y-2 flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Building2 className="h-4 w-4 text-muted-foreground shrink-0" />
                      <h3 className="font-semibold truncate">{company.name}</h3>
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          STATUS_STYLES[company.verificationStatus] ??
                          "bg-gray-100 text-gray-800"
                        }`}
                      >
                        {STATUS_NAMES[company.verificationStatus] ?? "Unknown"}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-sm">
                      {company.ownerName && (
                        <div className="flex items-center gap-1.5">
                          <UserIcon className="h-3.5 w-3.5 text-muted-foreground" />
                          <span className="text-muted-foreground">Owner:</span>
                          <span>{company.ownerName}</span>
                        </div>
                      )}
                      {company.tin && (
                        <div>
                          <span className="text-muted-foreground">TIN:</span>{" "}
                          <span className="font-mono">{company.tin}</span>
                        </div>
                      )}
                      {company.businessLicenseNumber && (
                        <div>
                          <span className="text-muted-foreground">License:</span>{" "}
                          <span className="font-mono">{company.businessLicenseNumber}</span>
                        </div>
                      )}
                      {company.businessType && (
                        <div>
                          <span className="text-muted-foreground">Type:</span>{" "}
                          {company.businessType}
                        </div>
                      )}
                      {company.locations && company.locations.length > 0 && (
                        <div className="flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-muted-foreground" />
                          <span>
                            {company.locations[0].city ?? company.locations[0].address}
                          </span>
                        </div>
                      )}
                    </div>

                    {company.description && (
                      <p className="text-sm text-muted-foreground line-clamp-2">
                        {company.description}
                      </p>
                    )}

                    {company.verificationNotes && !isPending && (
                      <p className="text-sm text-muted-foreground">
                        <span className="font-medium">Notes:</span> {company.verificationNotes}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-2 shrink-0 justify-center w-52">
                    <Button asChild size="sm" variant="outline">
                      <a href={etradeUrl} target="_blank" rel="noreferrer">
                        <ExternalLink className="h-4 w-4 mr-1" />
                        {company.tin ? "Verify on eTrade" : "Search on eTrade"}
                      </a>
                    </Button>

                    {!company.tin && isPending && (
                      <div className="flex items-center gap-1.5 text-xs text-amber-600 border border-amber-300 rounded px-2 py-1.5">
                        <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
                        <span>No TIN — search by company name</span>
                      </div>
                    )}

                    {isPending && (
                      <>
                        <Button
                          size="sm"
                          onClick={() => verifyMutation.mutate(company.id)}
                          disabled={verifyMutation.isPending}
                        >
                          <CheckCircle className="h-4 w-4 mr-1" />
                          {verifyMutation.isPending &&
                          verifyMutation.variables === company.id
                            ? "Approving…"
                            : "Approve"}
                        </Button>

                        <Button
                          size="sm"
                          variant="destructive"
                          onClick={() => {
                            setRejecting(company);
                            setRejectReason("");
                          }}
                          disabled={rejectMutation.isPending}
                        >
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      )}

      <Dialog open={!!rejecting} onOpenChange={(o) => !o && setRejecting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject "{rejecting?.name}"?</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <p className="text-sm text-muted-foreground">
              Provide a reason. The supplier will see this message and their products will
              remain hidden.
            </p>
            <div className="space-y-1">
              <Label>Reason</Label>
              <Textarea
                rows={3}
                value={rejectReason}
                onChange={(e) => setRejectReason(e.target.value)}
                placeholder="e.g. Business license expired / TIN not found on eTrade / incomplete information"
                
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejecting(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={!rejectReason.trim() || rejectMutation.isPending}
              onClick={() => {
                if (!rejecting) return;
                rejectMutation.mutate({ id: rejecting.id, reason: rejectReason.trim() });
              }}
            >
              {rejectMutation.isPending ? "Rejecting…" : "Reject company"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}