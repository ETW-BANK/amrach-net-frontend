import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { userService } from "@/api/userService";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";
import type { UserSummary } from "@/types/api";

export default function Users() {
  const [search, setSearch] = useState("");

  const { data, isLoading, isError, error } = useQuery<UserSummary[]>({
    queryKey: ["users"],
    queryFn: () => userService.list(),
    retry: false,
  });

  const users = data ?? [];
  const filtered = search
    ? users.filter((u) =>
        `${u.firstName ?? ""} ${u.lastName ?? ""} ${u.email ?? ""}`
          .toLowerCase()
          .includes(search.toLowerCase())
      )
    : users;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Users</h1>
        <Input
          placeholder="Search users…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : isError ? (
        <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
          Failed to load users: {(error as Error)?.message ?? "Unknown error"}
        </div>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Company</TableHead>
              <TableHead>Roles</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((u) => (
              <TableRow key={u.id}>
                <TableCell>
                  {`${u.firstName ?? ""} ${u.lastName ?? ""}`.trim() || "—"}
                </TableCell>
                <TableCell>{u.email ?? "—"}</TableCell>
                <TableCell>{u.phoneNumber ?? "—"}</TableCell>
                <TableCell>{u.companyName || "—"}</TableCell>
                <TableCell>
                  <div className="flex flex-wrap gap-1">
                    {u.roles && u.roles.length > 0
                      ? u.roles.map((r) => (
                          <Badge key={r} variant="secondary">
                            {r}
                          </Badge>
                        ))
                      : "—"}
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={u.isBlocked ? "destructive" : "default"}>
                    {u.isBlocked ? "Blocked" : "Active"}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="text-center text-muted-foreground">
                  No users found.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      )}
    </div>
  );
}