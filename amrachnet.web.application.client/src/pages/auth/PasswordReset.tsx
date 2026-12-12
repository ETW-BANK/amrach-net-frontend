import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";

export default function PasswordReset() {
  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <form className="w-full max-w-sm space-y-4" onSubmit={(e) => e.preventDefault()}>
        <h1 className="text-2xl font-semibold">Reset password</h1>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="you@example.com" />
        </div>
        <Button type="submit" className="w-full">Send reset link</Button>
        <p className="text-sm text-center text-muted-foreground">
          <Link to="/login" className="underline">Back to sign in</Link>
        </p>
      </form>
    </div>
  );
}