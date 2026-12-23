import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { CheckCircle, Clock, XCircle, Building2 } from "lucide-react";
import { companyService } from "@/api/companyService";
import { extractApiError } from "@/api/apiClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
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

export default function CompanyVerificationStatus({ companyId }: { companyId: number }) {
  const queryClient = useQueryClient();
  const [tin, setTin] = useState("");
  const [licenseNo, setLicenseNo] = useState("");

  const { data: company, isLoading } = useQuery({
    queryKey: ["company", companyId],
    queryFn: () => companyService.get(companyId),
  });

  const updateTinMutation = useMutation({
    mutationFn: () => companyService.updateTin(companyId, tin.trim(), licenseNo.trim() || undefined),
    onSuccess: () => {
      toast.success("TIN submitted. Your company is now under review.");
      queryClient.invalidateQueries({ queryKey: ["company", companyId] });
      setTin("");
      setLicenseNo("");
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  if (isLoading || !company) {
    return <Card className="p-4 text-muted-foreground">Loading company info…</Card>;
  }

  const status = company.verificationStatus;

  // Verified states — show badge only
  if (status === 2 || status === 3 || status === 4) {
    return (
      <Card className="p-4 border-green-500/40 bg-green-50/30">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-800">{STATUS_NAMES[status]}</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Your company is verified. Buyers can see all your products.
        </p>
      </Card>
    );
  }

  // Under review — show pending note
  if (status === 1) {
    return (
      <Card className="p-4 border-amber-500/40 bg-amber-50/30">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-amber-600" />
          <span className="font-semibold text-amber-800">Under Review</span>
        </div>
        <p className="text-sm text-muted-foreground mt-1">
          Your company is pending admin approval. Products you create will remain hidden
          until verification is complete.
        </p>
        {company.verificationNotes && (
          <p className="text-sm text-muted-foreground mt-2">
            <span className="font-medium">Notes:</span> {company.verificationNotes}
          </p>
        )}
      </Card>
    );
  }

  // Rejected — show reason + TIN/License form to resubmit
  if (status === 6) {
    return (
      <Card className="p-4 border-red-500/40 bg-red-50/30 space-y-3">
        <div className="flex items-center gap-2">
          <XCircle className="h-5 w-5 text-red-600" />
          <span className="font-semibold text-red-800">Verification Rejected</span>
        </div>
        {company.verificationNotes && (
          <p className="text-sm text-muted-foreground">
            <span className="font-medium">Reason:</span> {company.verificationNotes}
          </p>
        )}
        <p className="text-sm">
          Add your business TIN (and optional license number) below to resubmit for verification.
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (tin.trim().length < 6) {
              toast.error("Enter a valid TIN");
              return;
            }
            updateTinMutation.mutate();
          }}
          className="space-y-3"
        >
          <div className="space-y-1">
            <Label htmlFor="resubmit-tin">Business TIN</Label>
            <Input
              id="resubmit-tin"
              value={tin}
              onChange={(e) => setTin(e.target.value)}
              placeholder="e.g. 0016746422"
              maxLength={50}
            />
          </div>
          <div className="space-y-1">
            <Label htmlFor="resubmit-license">Business License Number (optional)</Label>
            <Input
              id="resubmit-license"
              value={licenseNo}
              onChange={(e) => setLicenseNo(e.target.value)}
              placeholder="e.g. 14/665/504821/2006"
              maxLength={100}
            />
          </div>
          <Button type="submit" disabled={updateTinMutation.isPending || !tin.trim()}>
            {updateTinMutation.isPending ? "Submitting…" : "Resubmit for verification"}
          </Button>
        </form>
      </Card>
    );
  }

  // Registered (0) — buyer auto-company or manual not-yet-submitted
  return (
    <Card className="p-4">
      <div className="flex items-center gap-2">
        <Building2 className="h-5 w-5 text-muted-foreground" />
        <span className="font-semibold">{STATUS_NAMES[status] ?? "Unknown"}</span>
      </div>
      <p className="text-sm text-muted-foreground mt-1">
        {status === 0 && "Your company is registered. If you're a supplier, an admin may need to verify it."}
      </p>
    </Card>
  );
}