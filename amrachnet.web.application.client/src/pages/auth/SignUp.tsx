import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { authService } from "@/api/authService";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { BrandLogo } from "@/components/layout/BrandLogo";

const schema = z
  .object({
    firstName: z.string().min(2, "Min 2 characters").max(50, "Max 50 characters"),
    lastName: z.string().min(2, "Min 2 characters").max(50, "Max 50 characters"),
    email: z.string().email("Enter a valid email"),
    phoneNumber: z.string().min(1, "Phone is required"),
    password: z.string().min(6, "Min 6 characters").max(100, "Max 100 characters"),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type FormValues = z.infer<typeof schema>;

export default function SignUp() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const mutation = useMutation({
    mutationFn: (v: FormValues) =>
      authService.register({
        firstName: v.firstName,
        lastName: v.lastName,
        email: v.email,
        phoneNumber: v.phoneNumber,
        password: v.password,
        confirmPassword: v.confirmPassword,
        role: "Hybrid",
      }),
    onSuccess: () => {
      toast.success("Account created — please sign in");
      navigate("/login", { replace: true });
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-6">
      <BrandLogo />
      <form
        onSubmit={handleSubmit((v) => mutation.mutate(v))}
        className="w-full max-w-md space-y-4"
      >
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Create account</h1>
          <p className="text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link to="/login" className="underline">
              Sign in
            </Link>
          </p>
          <p className="text-sm text-muted-foreground">
            Registering a business?{" "}
            <Link to="/signup/supplier" className="underline">
              Register as a supplier
            </Link>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="First name" error={errors.firstName?.message}>
            <Input {...register("firstName")} />
          </Field>
          <Field label="Last name" error={errors.lastName?.message}>
            <Input {...register("lastName")} />
          </Field>
        </div>

        <Field label="Email" error={errors.email?.message}>
          <Input type="email" {...register("email")} />
        </Field>

        <Field label="Phone" error={errors.phoneNumber?.message}>
          <Input {...register("phoneNumber")} />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Password" error={errors.password?.message}>
            <Input type="password" {...register("password")} />
          </Field>
          <Field label="Confirm" error={errors.confirmPassword?.message}>
            <Input type="password" {...register("confirmPassword")} />
          </Field>
        </div>

        <Button type="submit" className="w-full" disabled={mutation.isPending}>
          {mutation.isPending ? "Creating…" : "Create account"}
        </Button>
      </form>
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-1">
      <Label>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}