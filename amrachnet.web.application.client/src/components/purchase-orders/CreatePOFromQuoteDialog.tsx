import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { useCreatePOFromQuote } from "@/hooks/usePO";
import { useAuth } from "@/context/AuthContext";
import type { components } from "@/types/generated";

type QuoteDto = components["schemas"]["QuoteDto"];

const addressSchema = z.object({
  street: z.string().min(5, "Street address is required"),
  city: z.string().min(2, "City is required"),
  state: z.string().optional(),
  country: z.string().min(2, "Country is required"),
  postalCode: z.string().optional(),
  contactName: z.string().optional(),
  contactPhone: z.string().optional(),
});

const schema = z.object({
  notes: z.string().max(1000).optional(),
  paymentTerms: z.string().max(500).optional(),
  requestedDeliveryDate: z.string().optional(),
  shippingAddress: addressSchema,
  billingAddress: addressSchema,
});

type FormValues = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  quote: QuoteDto;
}

export default function CreatePOFromQuoteDialog({
  open,
  onOpenChange,
  quote,
}: Props) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const createPO = useCreatePOFromQuote(quote.id ?? 0);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      notes: "",
      paymentTerms: quote.paymentTerms ?? "",
      requestedDeliveryDate: "",
      shippingAddress: {
        street: "",
        city: "",
        state: "",
        country: "Ethiopia",
        postalCode: "",
        contactName: "",
        contactPhone: "",
      },
      billingAddress: {
        street: "",
        city: "",
        state: "",
        country: "Ethiopia",
        postalCode: "",
        contactName: "",
        contactPhone: "",
      },
    },
  });

  useEffect(() => {
    if (!open) return;
    reset({
      notes: "",
      paymentTerms: quote.paymentTerms ?? "",
      requestedDeliveryDate: "",
      shippingAddress: {
        street: "",
        city: "",
        state: "",
        country: "Ethiopia",
        postalCode: "",
        contactName: "",
        contactPhone: "",
      },
      billingAddress: {
        street: "",
        city: "",
        state: "",
        country: "Ethiopia",
        postalCode: "",
        contactName: "",
        contactPhone: "",
      },
    });
  }, [open, quote, reset]);

  const onSubmit = (values: FormValues) => {
    if (!user?.companyId) return;
    if (!quote.id) return;

    createPO.mutate(
      {
        quoteId: quote.id,
        buyerId: user.companyId,
        notes: values.notes || null,
        paymentTerms: values.paymentTerms || null,
        requestedDeliveryDate: values.requestedDeliveryDate
          ? new Date(values.requestedDeliveryDate).toISOString()
          : null,
        shippingAddress: {
          street: values.shippingAddress.street,
          city: values.shippingAddress.city,
          state: values.shippingAddress.state || undefined,
          country: values.shippingAddress.country,
          postalCode: values.shippingAddress.postalCode || undefined,
          contactName: values.shippingAddress.contactName || undefined,
          contactPhone: values.shippingAddress.contactPhone || undefined,
        },
        billingAddress: {
          street: values.billingAddress.street,
          city: values.billingAddress.city,
          state: values.billingAddress.state || undefined,
          country: values.billingAddress.country,
          postalCode: values.billingAddress.postalCode || undefined,
          contactName: values.billingAddress.contactName || undefined,
          contactPhone: values.billingAddress.contactPhone || undefined,
        },
      },
      {
        onSuccess: (po) => {
          onOpenChange(false);
          if (po.id) navigate(`/purchase-orders/${po.id}`);
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Create Purchase Order from {quote.quoteNumber}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Card className="p-4 space-y-2 bg-muted/50">
            <p className="text-sm">
              <span className="text-muted-foreground">Supplier:</span>{" "}
              {quote.supplierName}
            </p>
            <p className="text-sm">
              <span className="text-muted-foreground">Total:</span>{" "}
              <span className="font-semibold">
                {(quote.totalAmount ?? 0).toFixed(2)} ETB
              </span>
            </p>
          </Card>

          <div className="space-y-3">
            <h3 className="font-medium text-sm">Shipping Address *</h3>
            <div className="space-y-1">
              <Label className="text-xs">Street address</Label>
              <Input {...register("shippingAddress.street")} placeholder="123 Main St" />
              {errors.shippingAddress?.street && (
                <p className="text-xs text-destructive">{errors.shippingAddress.street.message}</p>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <Label className="text-xs">City</Label>
                <Input {...register("shippingAddress.city")} />
                {errors.shippingAddress?.city && (
                  <p className="text-xs text-destructive">{errors.shippingAddress.city.message}</p>
                )}
              </div>
              <div className="space-y-1">
                <Label className="text-xs">State / Region</Label>
                <Input {...register("shippingAddress.state")} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Country</Label>
                <Input {...register("shippingAddress.country")} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <Label className="text-xs">Postal code</Label>
                <Input {...register("shippingAddress.postalCode")} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Contact name</Label>
                <Input {...register("shippingAddress.contactName")} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Contact phone</Label>
                <Input {...register("shippingAddress.contactPhone")} />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-medium text-sm">Billing Address *</h3>
            <div className="space-y-1">
              <Label className="text-xs">Street address</Label>
              <Input {...register("billingAddress.street")} placeholder="123 Main St" />
              {errors.billingAddress?.street && (
                <p className="text-xs text-destructive">{errors.billingAddress.street.message}</p>
              )}
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <Label className="text-xs">City</Label>
                <Input {...register("billingAddress.city")} />
                {errors.billingAddress?.city && (
                  <p className="text-xs text-destructive">{errors.billingAddress.city.message}</p>
                )}
              </div>
              <div className="space-y-1">
                <Label className="text-xs">State / Region</Label>
                <Input {...register("billingAddress.state")} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Country</Label>
                <Input {...register("billingAddress.country")} />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="space-y-1">
                <Label className="text-xs">Postal code</Label>
                <Input {...register("billingAddress.postalCode")} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Contact name</Label>
                <Input {...register("billingAddress.contactName")} />
              </div>
              <div className="space-y-1">
                <Label className="text-xs">Contact phone</Label>
                <Input {...register("billingAddress.contactPhone")} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label className="text-xs">Requested delivery date</Label>
              <Input type="date" {...register("requestedDeliveryDate")} />
            </div>
            <div className="space-y-1">
              <Label className="text-xs">Payment terms</Label>
              <Input {...register("paymentTerms")} placeholder="e.g., Net 30" />
            </div>
          </div>

          <div className="space-y-1">
            <Label className="text-xs">Notes (optional)</Label>
            <Textarea rows={2} {...register("notes")} />
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={createPO.isPending}>
              {createPO.isPending ? "Creating..." : "Create Purchase Order"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}