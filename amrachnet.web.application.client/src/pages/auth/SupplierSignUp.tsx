import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate, Link } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { apiClient, extractApiError } from "@/api/apiClient";
import { authService } from "@/api/authService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { CheckCircle, Search, ArrowLeft, ShieldCheck, ShieldAlert } from "lucide-react";
import { BrandLogo } from "@/components/layout/BrandLogo";

// ============================================================================
// Types
// ============================================================================

interface LicenseSummary {
  licenseNo: string;
  mainGuid: string;
  businessName: string;
  legalStatus: string;
  issuedDate: string;
  expiryDate: string;
}

interface VerifiedData {
  tin: string;
  licenseNo: string;
  businessNameEnglish: string;
  managerName: string;
  managerNameAmharic: string;
  address: string;
  phone: string;
  sector: string;
  licenseStatus: string;
  capital: number | null;
  registeredDate: string;
}

type Mode = "choice" | "tin" | "manual";

// ============================================================================
// Step 1 — Tin Lookup (Path A)
// ============================================================================

function TinLookupStep({ onVerified }: { onVerified: (data: VerifiedData) => void }) {
  const [tin, setTin] = useState("");
  const [licenses, setLicenses] = useState<LicenseSummary[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleLookup = async () => {
    if (tin.length !== 10) {
      toast.error("TIN must be exactly 10 digits");
      return;
    }
    setIsSearching(true);
    setSearched(false);
    try {
      const { data } = await apiClient.get<any>("/api/SupplierVerification/lookup", {
        params: { tin },
      });
      const list: LicenseSummary[] =
        Array.isArray(data) ? data :
        Array.isArray(data?.value) ? data.value :
        Array.isArray(data?.data) ? data.data : [];
      setLicenses(list);
      setSearched(true);
      if (list.length === 0) toast.error("No licenses found for this TIN");
    } catch (err) {
      toast.error("Lookup failed - check the TIN");
      setLicenses([]);
      setSearched(true);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectLicense = async (license: LicenseSummary) => {
    setIsVerifying(true);
    try {
      const { data } = await apiClient.get("/api/SupplierVerification/verify", {
        params: { tin, licenseNo: license.licenseNo },
      });
      if (!data.isSuccess) {
        toast.error(data.errorMessage || "Verification failed");
        return;
      }
      toast.success("Business verified");
      onVerified({
        tin: data.tin,
        licenseNo: data.licenseNo,
        businessNameEnglish: data.businessNameEnglish,
        managerName: data.managerName,
        managerNameAmharic: data.managerNameAmharic,
        address: data.address,
        phone: data.phone,
        sector: data.sector,
        licenseStatus: data.licenseStatus,
        capital: data.capital,
        registeredDate: data.registeredDate,
      });
    } catch (err) {
      toast.error(extractApiError(err));
    } finally {
      setIsVerifying(false);
    }
  };

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="tin">Business TIN</Label>
        <div className="flex gap-2">
          <Input
            id="tin"
            value={tin}
            onChange={(e) => setTin(e.target.value.replace(/\D/g, "").slice(0, 10))}
            placeholder="e.g., 0016746422"
            maxLength={10}
            inputMode="numeric"
          />
          <Button type="button" onClick={handleLookup} disabled={isSearching}>
            <Search className="h-4 w-4 mr-1" />
            {isSearching ? "Searching..." : "Find"}
          </Button>
        </div>
      </div>

      {searched && licenses.length === 0 && (
        <div className="rounded-md border border-destructive/40 bg-destructive/5 p-3 text-sm text-destructive">
          No business found for this TIN.
        </div>
      )}

      {licenses.length > 0 && (
        <div className="space-y-2">
          <p className="text-sm font-medium">Found {licenses.length} license(s) - select one:</p>
          {licenses.map((lic) => (
            <Card
              key={lic.licenseNo}
              className="p-4 cursor-pointer hover:border-primary transition-colors"
              onClick={() => !isVerifying && handleSelectLicense(lic)}
            >
              <div className="flex justify-between items-start">
                <div className="space-y-1">
                  <div className="font-semibold">
                    {lic.businessName || `License ${lic.licenseNo}`}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    License: <span className="font-mono">{lic.licenseNo}</span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    Issued: {lic.issuedDate} | Expires: {lic.expiryDate}
                  </div>
                </div>
                <CheckCircle className={`h-5 w-5 ${isVerifying ? "text-muted-foreground animate-pulse" : "text-green-600"}`} />
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// Main component
// ============================================================================

export default function SupplierSignUp() {
 
  const [mode, setMode] = useState<Mode>("choice");
  const [verified, setVerified] = useState<VerifiedData | null>(null);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-6">
      <BrandLogo />
      <div className="w-full max-w-lg space-y-6">
        <div className="space-y-1">
          <h1 className="text-2xl font-semibold">Register as a Supplier</h1>
          <p className="text-sm text-muted-foreground">
            Already have an account? <Link to="/login" className="underline">Sign in</Link>
          </p>
        </div>

        {mode === "choice" && (
          <>
            <div className="space-y-3">
              <Card
                className="p-5 cursor-pointer hover:border-primary transition-colors"
                onClick={() => setMode("tin")}
              >
                <div className="flex items-start gap-3">
                  <ShieldCheck className="h-6 w-6 text-green-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="font-semibold">I have a TIN</h2>
                    <p className="text-sm text-muted-foreground">
                      Enter your 10-digit TIN and we'll verify your business instantly.
                      You'll be able to publish products right away.
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className="p-5 cursor-pointer hover:border-primary transition-colors"
                onClick={() => setMode("manual")}
              >
                <div className="flex items-start gap-3">
                  <ShieldAlert className="h-6 w-6 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h2 className="font-semibold">I don't have a TIN</h2>
                    <p className="text-sm text-muted-foreground">
                      Register manually with your business details. An admin will
                      review your account — your products stay hidden until you're
                      verified.
                    </p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="text-sm text-muted-foreground text-center border-t pt-4">
              Not a business? <Link to="/signup" className="underline">Register as a buyer</Link>
            </div>
          </>
        )}

        {mode === "tin" && !verified && (
          <>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setMode("choice")}
              className="self-start -ml-2"
            >
              <ArrowLeft className="h-4 w-4 mr-1" /> Back
            </Button>
            <TinLookupStep onVerified={setVerified} />
            <div className="text-sm text-muted-foreground text-center border-t pt-4">
              Not a business? <Link to="/signup" className="underline">Register as a buyer</Link>
            </div>
          </>
        )}

        {mode === "tin" && verified && (
          <TinVerifiedForm verified={verified} onReset={() => setVerified(null)} />
        )}

        {mode === "manual" && <ManualRegistrationForm onBack={() => setMode("choice")} />}
      </div>
    </div>
  );
}

// ============================================================================
// Path A — TIN verified, now create account
// ============================================================================

const tinSchema = z
  .object({
    email: z.string().email("Enter a valid email"),
    password: z.string().min(6, "Min 6 characters").max(100),
    confirmPassword: z.string().min(1, "Confirm your password"),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
type TinFormValues = z.infer<typeof tinSchema>;

function TinVerifiedForm({ verified, onReset }: { verified: VerifiedData; onReset: () => void }) {
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<TinFormValues>({
    resolver: zodResolver(tinSchema),
  });

  const mutation = useMutation({
    mutationFn: (v: TinFormValues) =>
      authService.register({
        path: "TinLookup",         // ← tells the backend to auto-verify
        email: v.email,
        password: v.password,
        confirmPassword: v.confirmPassword,
        role: "Supplier",
        companyId: null,
        tin: verified.tin,
        licenseNo: verified.licenseNo,
        businessNameEnglish: verified.businessNameEnglish,
        sector: verified.sector,
        address: verified.address,
        registeredDate: verified.registeredDate,
        managerName: verified.managerName,
        managerNameAmharic: verified.managerNameAmharic,
        phoneFromLicense: verified.phone,
        capital: verified.capital,
      }),
    onSuccess: () => {
      toast.success("Supplier account created - please sign in");
      navigate("/login", { replace: true });
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  return (
    <>
      <Card className="p-4 border-green-600/40 bg-green-600/5 space-y-2">
        <div className="flex items-center gap-2">
          <CheckCircle className="h-5 w-5 text-green-600" />
          <span className="font-semibold text-green-700">Business verified</span>
        </div>
        <div className="text-sm space-y-1">
          <div><span className="text-muted-foreground">Business:</span> {verified.businessNameEnglish || "(no trade name)"}</div>
          <div><span className="text-muted-foreground">TIN:</span> {verified.tin}</div>
          <div><span className="text-muted-foreground">License:</span> {verified.licenseNo}</div>
          <div><span className="text-muted-foreground">Manager:</span> {verified.managerName}</div>
          <div><span className="text-muted-foreground">Phone:</span> {verified.phone}</div>
          <div><span className="text-muted-foreground">Address:</span> {verified.address}</div>
          <div><span className="text-muted-foreground">Sector:</span> {verified.sector}</div>
          <div><span className="text-muted-foreground">Status:</span> {verified.licenseStatus}</div>
        </div>
        <Button type="button" variant="ghost" size="sm" onClick={onReset} className="mt-2">
          <ArrowLeft className="h-4 w-4 mr-1" /> Use a different TIN
        </Button>
      </Card>

      <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-4">
        <p className="text-sm text-muted-foreground">
          Only email and password are needed — your name, phone, and business details
          come from the verified license above.
        </p>

        <Field label="Email" error={errors.email?.message}>
          <Input type="email" {...register("email")} placeholder="you@business.com" />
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
          {mutation.isPending ? "Creating account..." : "Create supplier account"}
        </Button>
      </form>
    </>
  );
}

// ============================================================================
// Path B — Manual registration
// ============================================================================

const manualSchema = z
  .object({
    companyName: z.string().min(2, "Company name required").max(200),
    ownerName: z.string().min(2, "Owner name required").max(200),
    phoneNumber: z.string().min(7, "Phone number required").max(20),
    tinNumber: z.string().max(50).optional().or(z.literal("")),
    businessLicenseNumber: z.string().max(100).optional().or(z.literal("")),
    businessType: z.string().max(100).optional().or(z.literal("")),
    description: z.string().max(1000).optional().or(z.literal("")),
    city: z.string().max(100).optional().or(z.literal("")),
    address: z.string().max(500).optional().or(z.literal("")),
    email: z.string().email("Enter a valid email"),
    password: z.string().min(6, "Min 6 characters").max(100),
    confirmPassword: z.string().min(1, "Confirm your password"),
    firstName: z.string().min(1, "First name required").max(100),
    lastName: z.string().min(1, "Last name required").max(100),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });
type ManualFormValues = z.infer<typeof manualSchema>;

function ManualRegistrationForm({ onBack }: { onBack: () => void }) {
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<ManualFormValues>({
    resolver: zodResolver(manualSchema),
  });

  const mutation = useMutation({
    mutationFn: (v: ManualFormValues) =>
      authService.register({
        path: "Manual",             // ← tells the backend to set UnderReview
        email: v.email,
        password: v.password,
        confirmPassword: v.confirmPassword,
        role: "Supplier",
        companyId: null,
        // Company details — user-typed
        name: v.companyName,
        ownerName: v.ownerName,
        tin: v.tinNumber || null,
        businessLicenseNumber: v.businessLicenseNumber || null,
        businessType: v.businessType || null,
        description: v.description || null,
        city: v.city || null,
        address: v.address || null,
        // User details
        firstName: v.firstName,
        lastName: v.lastName,
        phoneNumber: v.phoneNumber,
      }),
    onSuccess: () => {
      toast.success(
        "Account created. An admin will review your company — you'll be able to publish products once verified."
      );
      navigate("/login", { replace: true });
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  return (
    <>
      <Button type="button" variant="ghost" size="sm" onClick={onBack} className="self-start -ml-2">
        <ArrowLeft className="h-4 w-4 mr-1" /> Back
      </Button>

      <Card className="p-3 border-amber-600/40 bg-amber-600/5">
        <p className="text-sm">
          <strong>Manual registration.</strong> An admin will review your company.
          Your products stay hidden until you're verified.
        </p>
      </Card>

      <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-4">
        <h2 className="font-semibold">Company details</h2>

        <Field label="Company / Business name" error={errors.companyName?.message}>
          <Input {...register("companyName")} placeholder="Acme Trading PLC" />
        </Field>

        <Field label="Owner's full name" error={errors.ownerName?.message}>
          <Input {...register("ownerName")} placeholder="Jane Doe" />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="TIN (optional)" error={errors.tinNumber?.message}>
            <Input {...register("tinNumber")} placeholder="10 digits" maxLength={50} />
          </Field>
          <Field label="Business license (optional)" error={errors.businessLicenseNumber?.message}>
            <Input {...register("businessLicenseNumber")} placeholder="License #" maxLength={100} />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Business type (optional)" error={errors.businessType?.message}>
            <Input {...register("businessType")} placeholder="Manufacturer / Retailer" />
          </Field>
          <Field label="City (optional)" error={errors.city?.message}>
            <Input {...register("city")} placeholder="Addis Ababa" />
          </Field>
        </div>

        <Field label="Address (optional)" error={errors.address?.message}>
          <Textarea rows={2} {...register("address")} placeholder="Street address" />
        </Field>

        <Field label="Description (optional)" error={errors.description?.message}>
          <Textarea rows={2} {...register("description")} placeholder="What your business does" />
        </Field>

        <h2 className="font-semibold pt-2">Your account</h2>

        <div className="grid grid-cols-2 gap-3">
          <Field label="First name" error={errors.firstName?.message}>
            <Input {...register("firstName")} />
          </Field>
          <Field label="Last name" error={errors.lastName?.message}>
            <Input {...register("lastName")} />
          </Field>
        </div>

        <Field label="Phone number" error={errors.phoneNumber?.message}>
          <Input {...register("phoneNumber")} placeholder="+251 911 234 567" type="tel" />
        </Field>

        <Field label="Email" error={errors.email?.message}>
          <Input type="email" {...register("email")} placeholder="you@business.com" />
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
          {mutation.isPending ? "Creating account..." : "Register company"}
        </Button>
      </form>
    </>
  );
}

// ============================================================================
// Field helper
// ============================================================================

function Field({ label, error, children }: { label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <Label>{label}</Label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}