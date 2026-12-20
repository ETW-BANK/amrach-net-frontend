import { useState, useEffect } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { productService } from "@/api/productService";
import { uploadService } from "@/api/uploadService";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import { Plus, Trash2, Image as ImageIcon, Loader2, Upload } from "lucide-react";
import type { Product, Category } from "@/types/product";

const UNITS = ["piece", "kg", "liter", "meter", "box", "pack", "set"];
const CURRENCIES = ["ETB", "USD", "EUR"];

const variantSchema = z.object({
  id: z.coerce.number().int().optional(),
  variantName: z.string().min(1, "Name required").max(100),
  specificationsJson: z.string().optional(),
  price: z.coerce.number().min(0.01, "Min 0.01"),
  discountedPrice: z.union([z.coerce.number().min(0), z.literal("")]).optional(),
  currency: z.string().min(1),
  // Create path — absolute starting stock, cannot be negative
  initialQuantity: z.coerce.number().int().min(0, "Stock must be 0 or more").optional().default(0),
  // Edit path — delta applied after save (whole units)
  stockDelta: z.coerce.number().int().optional(),
});

const imageSchema = z.object({
  imageUrl: z.string().min(1, "Upload an image"),
  isPrimary: z.boolean(),
});

const schema = z.object({
  name: z.string().min(2).max(200),
  description: z.string().min(10).max(2000),
  specifications: z.string().max(2000).optional(),
  unitOfMeasure: z.string().min(1),
  minimumOrderQuantity: z.coerce.number().int().min(1),
  leadTimeDays: z.coerce.number().int().min(0),
  categoryId: z.string().min(1, "Select a parent category"),
  subCategoryId: z.string().optional(),
  variants: z.array(variantSchema).min(1, "Add at least one variant"),
  images: z.array(imageSchema).optional(),
});
type FormValues = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  supplierId: number;
  product?: Product | null;
  existingProducts?: Product[];
}

export default function ProductForm({
  open,
  onOpenChange,
  supplierId,
  product,
  existingProducts,
}: Props) {
  const queryClient = useQueryClient();
  const isEdit = !!product;
  const [showSuccess, setShowSuccess] = useState(false);
  const [uploadingIdx, setUploadingIdx] = useState<number | null>(null);

  const categories = useQuery<Category[]>({
    queryKey: ["categories"],
    queryFn: productService.listCategories,
    enabled: open,
    retry: false,
  });

  const allCategories = categories.data ?? [];
  const parentCategories = allCategories.filter(
    (c) => c.parentCategoryId == null
  );

  const {
    register, handleSubmit, setValue, watch, reset, control,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: product
      ? {
          name: product.name,
          description: product.description,
          specifications: product.specifications ?? "",
          unitOfMeasure: product.unitOfMeasure,
          minimumOrderQuantity: product.minimumOrderQuantity,
          leadTimeDays: product.leadTimeDays,
          categoryId: String(product.categoryId),
          subCategoryId: "",
          variants: product.variants.map((v) => ({
            id: v.id,
            variantName: v.variantName,
            specificationsJson: v.specificationsJson ?? "",
            price: v.price,
            discountedPrice: v.discountedPrice ?? undefined,
            currency: v.currency,
            initialQuantity: 0,   // ignored on edit
            stockDelta: 0,        // delta starts at zero
          })),
          images: product.images.map((i) => ({
            imageUrl: i.imageUrl,
            isPrimary: i.isPrimary,
          })),
        }
      : {
          unitOfMeasure: "piece",
          minimumOrderQuantity: 1,
          leadTimeDays: 1,
          categoryId: "",
          subCategoryId: "",
          variants: [
            {
              variantName: "Standard",
              currency: "ETB",
              price: 0,
              initialQuantity: 0,
            },
          ],
          images: [],
        },
  });

  // Initialize parent + subcategory correctly when editing
  useEffect(() => {
    if (!open || !product || allCategories.length === 0) return;
    const cat = allCategories.find((c) => c.id === product.categoryId);
    if (cat && cat.parentCategoryId != null) {
      setValue("categoryId", String(cat.parentCategoryId));
      setValue("subCategoryId", String(cat.id));
    } else {
      setValue("categoryId", product.categoryId ? String(product.categoryId) : "");
      setValue("subCategoryId", "");
    }
  }, [open, product, allCategories, setValue]);

  const variantsArray = useFieldArray({ control, name: "variants" });
  const imagesArray = useFieldArray({ control, name: "images" });

  const findDuplicateName = (name: string): Product | undefined => {
    if (!existingProducts) return undefined;
    const normalized = name.trim().toLowerCase();
    return existingProducts.find(
      (p) =>
        p.id !== product?.id &&
        p.name.trim().toLowerCase() === normalized
    );
  };

  const mutation = useMutation({
    mutationFn: async (v: FormValues) => {
      const duplicate = findDuplicateName(v.name);
      if (duplicate) {
        const proceed = window.confirm(
          `You already have a product named "${duplicate.name}".\n\n` +
            `Products with the same name are allowed as long as variants differ.\n\n` +
            `Continue creating "${v.name}"?`
        );
        if (!proceed) {
          throw new Error("__ABORTED__");
        }
      }

      const finalCategoryId = v.subCategoryId
        ? Number(v.subCategoryId)
        : Number(v.categoryId);

      const payload = {
        name: v.name,
        description: v.description,
        specifications: v.specifications || null,
        unitOfMeasure: v.unitOfMeasure,
        minimumOrderQuantity: v.minimumOrderQuantity,
        leadTimeDays: v.leadTimeDays,
        categoryId: finalCategoryId,
        supplierId,
        variants: v.variants.map((vr) => {
          const base = {
            variantName: vr.variantName,
            specificationsJson: vr.specificationsJson || null,
            price: Number(vr.price),
            discountedPrice:
              typeof vr.discountedPrice === "number" ? vr.discountedPrice : null,
            currency: vr.currency,
          };
          if (isEdit) {
            // Backend expects { id, stockDelta } for existing variants.
            // New variants added during edit have id = 0 and are created server-side.
            return {
              ...base,
              id: vr.id ?? 0,
              stockDelta: Number(vr.stockDelta ?? 0),
            };
          }
          return {
            ...base,
            initialQuantity: Number(vr.initialQuantity ?? 0),
          };
        }),
        images: (v.images ?? []).map((img) => ({
          imageUrl: img.imageUrl,
          isPrimary: img.isPrimary,
        })),
      };
      return isEdit
        ? productService.update(product!.id, payload)
        : productService.create(payload);
    },
    onSuccess: () => {
      toast.success(isEdit ? "Product updated" : "Product created");
      queryClient.invalidateQueries({ queryKey: ["products"] });
      if (product?.id) {
        queryClient.invalidateQueries({ queryKey: ["product", product.id] });
      }
      queryClient.invalidateQueries({ queryKey: ["inventory"] });
      reset();
      setShowSuccess(true);
    },
    onError: (err) => {
      if (err instanceof Error && err.message === "__ABORTED__") {
        return;
      }
      toast.error(extractApiError(err));
    },
  });

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    idx: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingIdx(idx);
    try {
      const { url } = await uploadService.uploadImage(file);
      setValue(`images.${idx}.imageUrl`, url, { shouldValidate: true });
      toast.success("Image uploaded");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingIdx(null);
      e.target.value = "";
    }
  };

  const unit = watch("unitOfMeasure");
  const categoryId = watch("categoryId");
  const subCategoryId = watch("subCategoryId");

  const subCategories = allCategories.filter(
    (c) =>
      categoryId &&
      categoryId !== "__none__" &&
      c.parentCategoryId === Number(categoryId)
  );
  const hasSubCategories = subCategories.length > 0;

  return (
    <Dialog
      open={open}
      onOpenChange={(o) => {
        onOpenChange(o);
        if (!o) setShowSuccess(false);
      }}
    >
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        {showSuccess ? (
          <>
            <DialogHeader>
              <DialogTitle>Success!</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <p className="text-center text-muted-foreground">
                {isEdit
                  ? "Product updated successfully."
                  : "Product created successfully."}
              </p>
              <div className="flex flex-col gap-2">
                {!isEdit && (
                  <Button onClick={() => setShowSuccess(false)}>
                    <Plus className="h-4 w-4 mr-2" /> Add another product
                  </Button>
                )}
                <Button
                  variant="outline"
                  onClick={() => {
                    setShowSuccess(false);
                    onOpenChange(false);
                  }}
                >
                  {isEdit ? "Close" : "Done — view products"}
                </Button>
              </div>
            </div>
          </>
        ) : (
          <>
            <DialogHeader>
              <DialogTitle>
                {isEdit ? "Edit product" : "Add product"}
              </DialogTitle>
            </DialogHeader>
            <form
              onSubmit={handleSubmit((v) => mutation.mutate(v))}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-3">
                <Field label="Name" error={errors.name?.message}>
                  <Input {...register("name")} placeholder="Cotton T-Shirt" />
                </Field>

                <Field label="Category (Parent)" error={errors.categoryId?.message}>
                  <Select
                    value={categoryId ?? ""}
                    onValueChange={(v) => {
                      setValue("categoryId", v, { shouldValidate: true });
                      setValue("subCategoryId", "");
                    }}
                  >
                    <SelectTrigger>
                      <SelectValue
                        placeholder={
                          categories.isLoading ? "Loading…" : "Select parent"
                        }
                      />
                    </SelectTrigger>
                    <SelectContent>
                      {parentCategories.map((c) => (
                        <SelectItem key={c.id} value={String(c.id)}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
              </div>

              {hasSubCategories && (
                <Field label="Subcategory (optional)">
                  <Select
                    value={subCategoryId ?? ""}
                    onValueChange={(v) => setValue("subCategoryId", v)}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select subcategory" />
                    </SelectTrigger>
                    <SelectContent>
                      {subCategories.map((c) => (
                        <SelectItem key={c.id} value={String(c.id)}>
                          {c.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <p className="text-xs text-muted-foreground mt-1">
                    Leave empty to assign the product to the parent category.
                  </p>
                </Field>
              )}

              <Field label="Description" error={errors.description?.message}>
                <Textarea rows={2} {...register("description")} />
              </Field>

              <Field label="Specifications (optional)">
                <Textarea rows={2} {...register("specifications")} />
              </Field>

              <div className="grid grid-cols-3 gap-3">
                <Field label="Unit" error={errors.unitOfMeasure?.message}>
                  <Select
                    value={unit ?? ""}
                    onValueChange={(v) => setValue("unitOfMeasure", v)}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {UNITS.map((u) => (
                        <SelectItem key={u} value={u}>
                          {u}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </Field>
                <Field label="MOQ" error={errors.minimumOrderQuantity?.message}>
                  <Input
                    type="number"
                    min={1}
                    {...register("minimumOrderQuantity")}
                  />
                </Field>
                <Field
                  label="Lead time (days)"
                  error={errors.leadTimeDays?.message}
                >
                  <Input type="number" min={0} {...register("leadTimeDays")} />
                </Field>
              </div>

              <Card className="p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium">Variants</h3>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      variantsArray.append({
                        variantName: "",
                        currency: "ETB",
                        price: 0,
                        initialQuantity: 0,
                        stockDelta: 0,
                      })
                    }
                  >
                    <Plus className="h-3 w-3 mr-1" /> Add variant
                  </Button>
                </div>
                {variantsArray.fields.map((field, idx) => {
                  const variantId = watch(`variants.${idx}.id`);
                  const originalVariant = isEdit && variantId
                    ? product!.variants.find((v) => v.id === variantId)
                    : null;
                  const currentStock = originalVariant?.stockQuantity ?? 0;

                  return (
                    <Card key={field.id} className="p-3 space-y-2">
                      <div className="grid grid-cols-2 gap-2">
                        <Field
                          label="Variant name"
                          error={errors.variants?.[idx]?.variantName?.message}
                        >
                          <Input
                            {...register(`variants.${idx}.variantName`)}
                            placeholder="Small / Red"
                          />
                        </Field>
                        <Field label="Specs (optional)">
                          <Input
                            {...register(`variants.${idx}.specificationsJson`)}
                          />
                        </Field>
                      </div>
                      <div className="grid grid-cols-4 gap-2">
                        <Field
                          label="Price"
                          error={errors.variants?.[idx]?.price?.message}
                        >
                          <Input
                            type="number"
                            step="0.01"
                            {...register(`variants.${idx}.price`)}
                          />
                        </Field>
                        <Field label="Discounted">
                          <Input
                            type="number"
                            step="0.01"
                            {...register(`variants.${idx}.discountedPrice`)}
                          />
                        </Field>
                        <Field label="Currency">
                          <select
                            {...register(`variants.${idx}.currency`)}
                            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                          >
                            {CURRENCIES.map((c) => (
                              <option key={c} value={c}>
                                {c}
                              </option>
                            ))}
                          </select>
                        </Field>
                        {isEdit ? (
                          <Field
                            label="Adjust stock (+/-)"
                            error={errors.variants?.[idx]?.stockDelta?.message}
                          >
                            <div className="space-y-1">
                              {variantId ? (
                                <p className="text-xs text-muted-foreground">
                                  Current: {currentStock}
                                </p>
                              ) : (
                                <p className="text-xs text-muted-foreground">
                                  New variant
                                </p>
                              )}
                              <Input
                                type="number"
                                {...register(`variants.${idx}.stockDelta`)}
                                placeholder="0"
                              />
                            </div>
                          </Field>
                        ) : (
                          <Field
                            label="Initial stock"
                            error={errors.variants?.[idx]?.initialQuantity?.message}
                          >
                            <Input
                              type="number"
                              min={0}
                              {...register(`variants.${idx}.initialQuantity`)}
                              placeholder="0"
                            />
                          </Field>
                        )}
                      </div>
                      {variantsArray.fields.length > 1 && (
                        <Button
                          type="button"
                          variant="ghost"
                          size="sm"
                          onClick={() => variantsArray.remove(idx)}
                        >
                          <Trash2 className="h-3 w-3 mr-1" /> Remove variant
                        </Button>
                      )}
                    </Card>
                  );
                })}
              </Card>

              <Card className="p-3 space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-medium flex items-center gap-1">
                      <ImageIcon className="h-4 w-4" /> Product images
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1">
                      Upload JPEG, PNG, WebP, or GIF. Max 10 MB each.
                    </p>
                  </div>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() =>
                      imagesArray.append({ imageUrl: "", isPrimary: false })
                    }
                  >
                    <Plus className="h-3 w-3 mr-1" /> Add image
                  </Button>
                </div>

                {imagesArray.fields.length === 0 && (
                  <p className="text-xs text-muted-foreground italic">
                    No images yet. Add at least one to make your product
                    discoverable.
                  </p>
                )}

                {imagesArray.fields.map((field, idx) => {
                  const url = imagesArray.fields[idx].imageUrl;
                  const isUploading = uploadingIdx === idx;
                  return (
                    <div
                      key={field.id}
                      className="flex gap-3 items-start p-2 border rounded-md"
                    >
                      <div className="w-20 h-20 rounded bg-muted overflow-hidden flex-shrink-0 flex items-center justify-center">
                        {url ? (
                          <img
                            src={url}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        ) : isUploading ? (
                          <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
                        ) : (
                          <ImageIcon className="h-6 w-6 text-muted-foreground" />
                        )}
                      </div>

                      <div className="flex-1 min-w-0 space-y-1">
                        <label className="block">
                          <input
                            type="file"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                            onChange={(e) => handleImageUpload(e, idx)}
                            disabled={isUploading}
                            className="hidden"
                          />
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            disabled={isUploading}
                            onClick={(e) => {
                              const input = e.currentTarget
                                .previousSibling as HTMLInputElement;
                              input?.click();
                            }}
                          >
                            <Upload className="h-3 w-3 mr-1" />
                            {isUploading
                              ? "Uploading…"
                              : url
                              ? "Replace"
                              : "Choose file"}
                          </Button>
                        </label>
                        {url && (
                          <p
                            className="text-xs text-muted-foreground truncate"
                            title={url}
                          >
                            {url}
                          </p>
                        )}
                        {errors.images?.[idx]?.imageUrl && (
                          <p className="text-xs text-destructive">
                            {errors.images[idx]?.imageUrl?.message}
                          </p>
                        )}
                      </div>

                      <label className="flex items-center gap-1 text-xs self-center">
                        <input
                          type="checkbox"
                          {...register(`images.${idx}.isPrimary`)}
                        />
                        Primary
                      </label>

                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        onClick={() => imagesArray.remove(idx)}
                      >
                        <Trash2 className="h-3 w-3" />
                      </Button>
                    </div>
                  );
                })}
              </Card>

              <DialogFooter>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => onOpenChange(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={mutation.isPending}>
                  {mutation.isPending
                    ? "Saving…"
                    : isEdit
                    ? "Save changes"
                    : "Create product"}
                </Button>
              </DialogFooter>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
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