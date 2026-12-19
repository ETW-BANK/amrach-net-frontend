import { Link, useNavigate } from "react-router-dom";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BrandLogo } from "@/components/layout/BrandLogo";
import { useAuth } from "@/context/AuthContext";
import { useCreateRFQ } from "@/hooks/useRFQ";
import { useProducts } from "@/hooks/useProducts";
import { ArrowLeft, Plus, Trash2 } from "lucide-react";

const lineItemSchema = z.object({
  productVariantId: z.string().min(1, "Select a product variant"),
  quantity: z.coerce.number().int().min(1, "At least 1"),
  targetPrice: z.union([z.coerce.number().min(0), z.literal("")]).optional(),
  specifications: z.string().max(1000).optional(),
});

const schema = z.object({
  title: z.string().min(2, "Title is required").max(200),
  description: z.string().max(2000).optional(),
  neededByDate: z.string().min(1, "Needed-by date is required"),
  isPublic: z.boolean(),
  lineItems: z.array(lineItemSchema).min(1, "Add at least one item"),
});
type FormValues = z.infer<typeof schema>;

export default function RFQCreate() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const createRFQ = useCreateRFQ();
  const { data: products } = useProducts();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      title: "",
      description: "",
      neededByDate: "",
      isPublic: true,
      lineItems: [{ productVariantId: "", quantity: 1 }],
    },
  });

  const lineItemsArray = useFieldArray({ control, name: "lineItems" });

  const variantOptions =
    products?.flatMap((p) =>
      (p.variants ?? []).map((v) => ({
        value: String(v.id),
        label: `${p.name} — ${v.variantName} (${v.currency} ${v.price})`,
        productName: p.name,
        variantName: v.variantName ?? "",
        price: v.price,
      }))
    ) ?? [];

  const onSubmit = (values: FormValues) => {
    if (!user?.id) return;

    createRFQ.mutate(
      {
        title: values.title,
        description: values.description || null,
        neededByDate: new Date(values.neededByDate).toISOString(),
       buyerId: user.companyId ?? user.id,
        isPublic: values.isPublic,
       targetSupplierIds: [],
        lineItems: values.lineItems.map((li) => ({
          productVariantId: Number(li.productVariantId),
          quantity: li.quantity,
          targetPrice:
            typeof li.targetPrice === "number" ? li.targetPrice : null,
          specifications: li.specifications || null,
        })),
      },
      {
        onSuccess: (rfq) => {
          navigate(`/rfq/${rfq.id}`);
        },
      }
    );
  };

  if (!user?.id) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md p-8 text-center space-y-4">
          <p>Sign in to create an RFQ.</p>
          <Link to="/login">
            <Button>Sign in</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center gap-3">
          <BrandLogo />
          <Link to="/rfq">
            <Button variant="ghost" size="sm">
              <ArrowLeft className="h-4 w-4 mr-1" /> RFQs
            </Button>
          </Link>
          <span className="font-semibold">Create RFQ</span>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-semibold">RFQ Details</h2>

            <div className="space-y-1">
              <Label htmlFor="title">Title *</Label>
              <Input
                id="title"
                {...register("title")}
                placeholder="Office supplies for Q1"
              />
              {errors.title && (
                <p className="text-xs text-destructive">{errors.title.message}</p>
              )}
            </div>

            <div className="space-y-1">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                rows={3}
                {...register("description")}
                placeholder="Describe your requirements..."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <Label htmlFor="neededByDate">Needed by *</Label>
                <Input
                  id="neededByDate"
                  type="date"
                  {...register("neededByDate")}
                />
                {errors.neededByDate && (
                  <p className="text-xs text-destructive">
                    {errors.neededByDate.message}
                  </p>
                )}
              </div>
              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    {...register("isPublic")}
                    className="h-4 w-4"
                  />
                  <span className="text-sm">
                    Publish publicly to all suppliers
                  </span>
                </label>
              </div>
            </div>
          </Card>

          <Card className="p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold">Line items</h2>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() =>
                  lineItemsArray.append({ productVariantId: "", quantity: 1 })
                }
              >
                <Plus className="h-3 w-3 mr-1" /> Add item
              </Button>
            </div>

            {lineItemsArray.fields.map((field, idx) => (
              <Card key={field.id} className="p-4 space-y-3">
                <div className="flex items-start justify-between">
                  <span className="text-xs text-muted-foreground">
                    Item #{idx + 1}
                  </span>
                  {lineItemsArray.fields.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => lineItemsArray.remove(idx)}
                    >
                      <Trash2 className="h-4 w-4 text-destructive" />
                    </Button>
                  )}
                </div>

                <div className="space-y-1">
                  <Label>Product variant *</Label>
                  <select
                    {...register(`lineItems.${idx}.productVariantId`)}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                  >
                    <option value="">Select a variant...</option>
                    {variantOptions.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                  {errors.lineItems?.[idx]?.productVariantId && (
                    <p className="text-xs text-destructive">
                      {errors.lineItems[idx]?.productVariantId?.message}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <Label>Quantity *</Label>
                    <Input
                      type="number"
                      min={1}
                      {...register(`lineItems.${idx}.quantity`)}
                    />
                    {errors.lineItems?.[idx]?.quantity && (
                      <p className="text-xs text-destructive">
                        {errors.lineItems[idx]?.quantity?.message}
                      </p>
                    )}
                  </div>
                  <div className="space-y-1">
                    <Label>Target price (optional)</Label>
                    <Input
                      type="number"
                      step="0.01"
                      min={0}
                      placeholder="What you'd like to pay"
                      {...register(`lineItems.${idx}.targetPrice`)}
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <Label>Specifications (optional)</Label>
                  <Textarea
                    rows={2}
                    placeholder="Any specific requirements for this item..."
                    {...register(`lineItems.${idx}.specifications`)}
                  />
                </div>
              </Card>
            ))}

            {errors.lineItems?.root && (
              <p className="text-xs text-destructive">
                {errors.lineItems.root.message}
              </p>
            )}
          </Card>

          <div className="flex gap-3 justify-end">
            <Link to="/rfq">
              <Button type="button" variant="outline">
                Cancel
              </Button>
            </Link>
            <Button type="submit" disabled={createRFQ.isPending}>
              {createRFQ.isPending ? "Creating..." : "Create RFQ"}
            </Button>
          </div>
        </form>
      </main>
    </div>
  );
}