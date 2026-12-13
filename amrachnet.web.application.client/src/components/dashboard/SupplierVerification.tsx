import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { apiClient } from "@/api/apiClient";
import type { UserDto } from "@/types/api";
import { toast } from "sonner";
import { Card } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ExternalLink, CheckCircle } from "lucide-react";

export default function SupplierVerification() {
  const queryClient = useQueryClient();

  // 1. Fetch pending suppliers
  const { data: pendingUsers, isLoading } = useQuery<UserDto[]>({
    queryKey: ["pending-suppliers"],
    queryFn: async () => {
      const res = await apiClient.get<UserDto[]>("/api/Users");
      // Client-side filter for now: suppliers who are not verified
      return res.data.filter(
        (u) => u.roles?.includes("Supplier") && !u.isEmailVerified
      );
    },
  });

  // 2. Mutation to approve
  const verifyMutation = useMutation({
    mutationFn: (userId: number) =>
      apiClient.post(`/api/Users/${userId}/verify-manual`),
    onSuccess: () => {
      toast.success("Supplier verified!");
      queryClient.invalidateQueries({ queryKey: ["pending-suppliers"] });
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err: AxiosError<{ message?: string }>) => {
      toast.error(
        err.response?.data?.message ?? "Failed to verify supplier"
      );
    },
  });

  if (isLoading) return <Skeleton className="h-64 w-full" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">
          Manual Supplier Verification
        </h1>
        <p className="text-muted-foreground">
          The eTrade API is currently unavailable. Please verify these suppliers
          manually using the links below.
        </p>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>eTrade Link</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {pendingUsers?.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="font-medium">
                    {user.firstName} {user.lastName}
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">{user.email}</div>
                  <div className="text-sm text-muted-foreground">
                    {user.phoneNumber}
                  </div>
                </TableCell>
                <TableCell>
                  <a
                    href={
                      user.email === "triangle@test.com"
                        ? "https://etrade.gov.et/business-license-checker?tin=0016746422&licenseNo=14%2F665%2F504821%2F2006"
                        : `https://etrade.gov.et/business-license-checker?tin=${user.companyId}`
                    }
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-blue-600 hover:underline"
                  >
                    Check eTrade <ExternalLink className="h-3 w-3" />
                  </a>
                </TableCell>
                <TableCell>
                  <Button
                    size="sm"
                    onClick={() => verifyMutation.mutate(user.id)}
                    disabled={verifyMutation.isPending}
                  >
                    <CheckCircle className="h-4 w-4 mr-1" />
                    Approve
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {pendingUsers?.length === 0 && (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center py-8 text-muted-foreground"
                >
                  No pending suppliers to verify.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </Card>
    </div>
  );
}