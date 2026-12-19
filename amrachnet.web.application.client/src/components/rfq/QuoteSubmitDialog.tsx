import { useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import { useCreateQuote } from "@/hooks/useRFQ";
import { useAuth } from "@/context/AuthContext";
import type { components } from "@/types/generated";

type RFQDto = components["schemas"]["RFQDto"];

const lineItemSchema = z.object({
  productVariantId: z.coerce.number().int().positive(),
  quantity: z.coerce.number().int().min(1),
  unitPrice: z.coerce.number().min(0.01, "Price must be greater than 0"),
});

const schema = z.object({
  termsAndConditions: z.string().min(10, "At least 10 characters").max(2000),
  validityDate: z.string().min(1, "Validity date is required"),
  paymentTerms: z.string().max(500).optional(),
  deliveryTerms: z.string().max(500).optional(),
  notes: z.string().max(1000).optional(),
  lineItems: z.array(lineItemSchema).min(1),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  rfq: RFQDto;
}

export default function QuoteSubmitDialog({ open, onOpenChange, rfq }: Props) {
  const { user } = useAuth();
  const createQuote = useCreateQuote(rfq.id ?? 0);

  const {
    register,
    handleSubmit,
    control,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      termsAndConditions: "",
      validityDate: "",
      paymentTerms: "",
      deliveryTerms: "",
      notes: "",
      lineItems: [],
    },
  });

  const lineItemsArray = useFieldArray({ control, name: "lineItems" });

  // Prefill line items when dialog opens
  useEffect(() => {
    if (!open || !rfq.lineItems) return;
    const defaultLineItems = rfq.lineItems.map((li) => ({
      productVariantId: li.productVariantId ?? 0,
      quantity: li.quantity ?? 1,
      unitPrice: 0,
    }));
    reset({
      termsAndConditions: "",
      validityDate: "",
      paymentTerms: "",
      deliveryTerms: "",
      notes: "",
      lineItems: defaultLineItems,
    });
  }, [open, rfq.lineItems, reset]);

  // Live total calculation
  const lineItemsWatch = watch("lineItems");
  const total = lineItemsWatch?.reduce(
    (sum, li) => sum + (Number(li.quantity) || 0) * (Number(li.unitPrice) || 0),
    0
  );

  const onSubmit = (values: FormValues) => {
    if (!user?.companyId) {
      toast.error("Your supplier account has no company. Contact support.");
      return;
    }
    if (!rfq.id) return;

    createQuote.mutate(
      {
        rfqId: rfq.id,
        supplierId: user.companyId,
        termsAndConditions: values.termsAndConditions,
        validityDate: new Date(values.validityDate).toISOString(),
        paymentTerms: values.paymentTerms || null,
        deliveryTerms: values.deliveryTerms || null,
        notes: values.notes || null,
        lineItems: values.lineItems.map((li) => ({
          productVariantId: li.productVariantId,
          quantity: li.quantity,
          unitPrice: li.unitPrice,
        })),
      },
      {
        onSuccess: () => {
          reset();
          onOpenChange(false);
        },
      }
    );
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Submit Quote for {rfq.rfqNumber}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Card className="p-4 space-y-3">
            <h3 className="font-medium">Your pricing</h3>
            {lineItemsArray.fields.map((field, idx) => {
              const rfqLine = rfq.lineItems?.[idx];
              return (
                <Card key={field.id} className="p-3 space-y-2">
                  <div className="min-w-0">
                    <p className="font-medium truncate">
                      {rfqLine?.productName ?? "Item"}
                      {rfqLine?.variantName
                        ? ` — ${rfqLine.variantName}`
                        : ""}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      Requested: {rfqLine?.quantity ?? 0}{" "}
                      {rfqLine?.unitOfMeasure ?? "units"}
                    </p>
                  </div>

                  <input
                    type="hidden"
                    {...register(`lineItems.${idx}.productVariantId`)}
                  />
                  <input
                    type="hidden"
                    {...register(`lineItems.${idx}.quantity`)}
                  />

                  <div className="grid grid-cols-2 gap-3 items-end">
                    <div className="space-y-1">
                      <Label className="text-xs">Unit price</Label>
                      <Input
                        type="number"
                        step="0.01"
                        min={0}
                        {...register(`lineItems.${idx}.unitPrice`)}
                        placeholder="0.00"
                      />
                      {errors.lineItems?.[idx]?.unitPrice && (
                        <p className="text-xs text-destructive">
                          {errors.lineItems[idx]?.unitPrice?.message}
                        </p>
                      )}
                    </div>
                    <div className="text-right text-sm">
                      <p className="text-muted-foreground">Line total</p>
                      <p className="font-semibold">
                        {(
                          (Number(lineItemsWatch?.[idx]?.quantity) || 0) *
                          (Number(lineItemsWatch?.[idx]?.unitPrice) || 0)
                        ).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </Card>
              );
            })}
          </Card>

          <div className="space-y-1">
            <Label>Terms and conditions *</Label>
            <Textarea
              rows={3}
              {...register("termsAndConditions")}
              placeholder="Standard terms..."
            />
            {errors.termsAndConditions && (
              <p className="text-xs text-destructive">
                {errors.termsAndConditions.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1">
              <Label>Validity date *</Label>
              <Input type="date" {...register("validityDate")} />
              {errors.validityDate && (
                <p className="text-xs text-destructive">
                  {errors.validityDate.message}
                </p>
              )}
            </div>
            <div className="space-y-1">
              <Label>Delivery terms</Label>
              <Input
                {...register("deliveryTerms")}
                placeholder="e.g., 7 days"
              />
            </div>
          </div>

          <div className="space-y-1">
            <Label>Payment terms</Label>
            <Input {...register("paymentTerms")} placeholder="e.g., Net 30" />
          </div>

          <div className="space-y-1">
            <Label>Notes (optional)</Label>
            <Textarea rows={2} {...register("notes")} />
          </div>

          <div className="border-t pt-3 flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Total</span>
            <span className="text-2xl font-bold text-primary">
              {(total ?? 0).toFixed(2)}
            </span>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={createQuote.isPending}>
              {createQuote.isPending ? "Submitting..." : "Submit Quote"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}