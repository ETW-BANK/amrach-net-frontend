import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiClient, extractApiError } from "@/api/apiClient";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ExternalLink, CheckCircle, XCircle } from "lucide-react";

interface CompanyDto {
  id: number;
  name: string;
  ownerName?: string | null;
  tin?: string | null;
  businessLicenseNumber?: string | null;
  businessType?: string | null;
  verificationStatus: number;
  verificationNotes?: string | null;
  locations?: { id: number; city?: string | null; address?: string | null }[];
}

interface SearchResult<T> {
  items: T[];
  totalCount: number;
  page: number;
  pageSize: number;
}

export default function SupplierVerification() {
  const queryClient = useQueryClient();
  const [rejecting, setRejecting] = useState<CompanyDto | null>(null);
  const [reason, setReason] = useState("");

  const { data, isLoading } = useQuery<SearchResult<CompanyDto>>({
    queryKey: ["admin", "companies", "pending"],
    queryFn: async () => {
      const res = await apiClient.get<SearchResult<CompanyDto>>(
        "/api/admin/companies/pending",
        { params: { page: 1, pageSize: 100 } }
      );
      return res.data;
    },
  });

  const verifyMutation = useMutation({
    mutationFn: async (companyId: number) => {
      await apiClient.post(`/api/admin/companies/${companyId}/verify`, {
        notes: "Verified by admin",
      });
    },
    onSuccess: () => {
      toast.success("Company verified — products are now live");
      queryClient.invalidateQueries({ queryKey: ["admin", "companies", "pending"] });
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  const rejectMutation = useMutation({
    mutationFn: async ({ id, reason }: { id: number; reason: string }) => {
      await apiClient.post(`/api/admin/companies/${id}/reject`, { reason });
    },
    onSuccess: () => {
      toast.success("Company rejected");
      setRejecting(null);
      setReason("");
      queryClient.invalidateQueries({ queryKey: ["admin", "companies", "pending"] });
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  if (isLoading) return <Skeleton className="h-64 w-full" />;

  const companies = data?.items ?? [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Manual Supplier Verification</h1>
        <p className="text-muted-foreground">
          Review companies that registered manually (no TIN lookup).
          Approve to publish their products, or reject with a reason.
        </p>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Company & Owner</TableHead>
              <TableHead>Business Info</TableHead>
              <TableHead>Location</TableHead>
              <TableHead>eTrade Link</TableHead>
              <TableHead>Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {companies.map((company) => {
              const location = company.locations?.[0];
              return (
                <TableRow key={company.id}>
                  <TableCell>
                    <div className="font-medium">{company.name}</div>
                    <div className="text-sm text-muted-foreground">
                      Owner: {company.ownerName ?? "—"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="text-sm">
                      TIN: {company.tin ?? <span className="text-muted-foreground">None</span>}
                    </div>
                    {company.businessType && (
                      <div className="text-xs text-muted-foreground">{company.businessType}</div>
                    )}
                  </TableCell>
                  <TableCell>
                    {location ? (
                      <span className="text-sm">
                        {[location.city, location.address].filter(Boolean).join(", ")}
                      </span>
                    ) : (
                      <span className="text-sm text-muted-foreground">—</span>
                    )}
                  </TableCell>
                  <TableCell>
                    <a
                      href={
                        company.tin
                          ? `https://etrade.gov.et/business-license-checker?tin=${company.tin}`
                          : "https://etrade.gov.et/"
                      }
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-1 text-blue-600 hover:underline text-sm"
                    >
                      Check eTrade <ExternalLink className="h-3 w-3" />
                    </a>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => verifyMutation.mutate(company.id)}
                        disabled={verifyMutation.isPending}
                      >
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => {
                          setRejecting(company);
                          setReason("");
                        }}
                        disabled={rejectMutation.isPending}
                      >
                        <XCircle className="h-4 w-4 mr-1" />
                        Reject
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
            {companies.length === 0 && (
              <TableRow>
                <TableCell colSpan={5} className="text-center py-8 text-muted-foreground">
                  No pending companies to verify.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>

      <Dialog open={!!rejecting} onOpenChange={(o) => !o && setRejecting(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject "{rejecting?.name}"?</DialogTitle>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <p className="text-sm text-muted-foreground">
              The supplier will see this reason.
            </p>
            <div className="space-y-1">
              <Label>Reason</Label>
              <Textarea
                rows={3}
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Incomplete business info"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setRejecting(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              disabled={!reason.trim() || rejectMutation.isPending}
              onClick={() => {
                if (!rejecting) return;
                rejectMutation.mutate({ id: rejecting.id, reason: reason.trim() });
              }}
            >
              {rejectMutation.isPending ? "Rejecting..." : "Reject company"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}