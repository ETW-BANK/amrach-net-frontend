import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { toast } from "sonner";
import { useAuth } from "@/context/AuthContext";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { homeRouteFor } from "@/lib/roles";
import { BrandLogo } from "@/components/layout/BrandLogo";

const schema = z.object({
  email: z.string().email("Enter a valid email"),
  password: z.string().min(1, "Password is required"),
  rememberMe: z.boolean().optional(),
});
type FormValues = z.infer<typeof schema>;

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation() as { state?: { from?: string } };

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { rememberMe: true },
  });

  const onSubmit = async (values: FormValues) => {
    try {
      const loggedInUser = await login(values);
      toast.success("Welcome back");

      // If a ProtectedRoute sent us here, honor that target;
      // otherwise send to the user's role-based home.
      const target = location.state?.from ?? homeRouteFor(loggedInUser);
      navigate(target, { replace: true });
    } catch (err) {
      toast.error(extractApiError(err));
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-6">
      <BrandLogo />
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-sm space-y-4">
        <h1 className="text-2xl font-semibold">Sign in</h1>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" {...register("email")} />
          {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>
          <Input id="password" type="password" {...register("password")} />
          {errors.password && (
            <p className="text-sm text-destructive">{errors.password.message}</p>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Checkbox
            id="rememberMe"
            defaultChecked
            onCheckedChange={(v) => setValue("rememberMe", v === true)}
          />
          <Label htmlFor="rememberMe">Remember me</Label>
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? "Signing in…" : "Sign in"}
        </Button>

        <div className="text-sm text-center text-muted-foreground">
          <Link to="/forgot-password" className="underline">Forgot password?</Link>
          {" · "}
          <Link to="/signup" className="underline">Create account</Link>
        </div>
      </form>
    </div>
  );
}