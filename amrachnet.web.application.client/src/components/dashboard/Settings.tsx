import { useAuth } from "@/context/AuthContext";
import { Card } from "@/components/ui/card";

export default function Settings() {
  const { user } = useAuth();
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">Settings</h1>
      <Card className="p-6 space-y-1">
        <div className="text-sm text-muted-foreground">Signed in as</div>
        <div className="font-medium">{user?.email ?? "—"}</div>
      </Card>
    </div>
  );
}