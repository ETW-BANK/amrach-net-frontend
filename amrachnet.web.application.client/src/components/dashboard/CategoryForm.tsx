import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { categoryService } from "@/api/categoryService";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import type { components } from "@/types/generated";

type CategoryDto = components["schemas"]["CategoryDto"];

const schema = z.object({
  name: z.string().min(2, "Name required").max(150),
  description: z.string().max(500).optional(),
  icon: z.string().max(100).optional(),
  parentCategoryId: z.string().optional(),
});

type FormValues = z.infer<typeof schema>;

interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  category?: CategoryDto | null;
  defaultParentId?: number | null;
}

export default function CategoryForm({
  open,
  onOpenChange,
  category,
  defaultParentId,
}: Props) {
  const queryClient = useQueryClient();
  const isEdit = !!category;

  const categories = useQuery({
    queryKey: ["categories"],
    queryFn: () => categoryService.list(),
    enabled: open,
  });

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      description: "",
      icon: "",
      parentCategoryId: "",
    },
  });

  useEffect(() => {
    if (!open) return;
    if (category) {
      reset({
        name: category.name ?? "",
        description: category.description ?? "",
        icon: category.icon ?? "",
        parentCategoryId: category.parentCategoryId
          ? String(category.parentCategoryId)
          : "",
      });
    } else {
      reset({
        name: "",
        description: "",
        icon: "",
        parentCategoryId: defaultParentId ? String(defaultParentId) : "",
      });
    }
  }, [open, category, defaultParentId, reset]);

  const parentCategoryId = watch("parentCategoryId");

  // Only ROOT categories are allowed as parents (no subcategory nesting)
  const parentOptions = (categories.data ?? []).filter((c) => {
    if (c.parentCategoryId != null) return false; // exclude subcategories
    if (isEdit && category?.id && c.id === category.id) return false; // exclude self
    return true;
  });

  const mutation = useMutation({
    mutationFn: (v: FormValues) => {
      const payload = {
        name: v.name.trim(),
        description: v.description?.trim() || null,
        icon: v.icon?.trim() || null,
        parentCategoryId: v.parentCategoryId ? Number(v.parentCategoryId) : null,
      };
      return isEdit
        ? categoryService.update(category!.id!, payload)
        : categoryService.create(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["categories", "tree"] });
      toast.success(isEdit ? "Category updated" : "Category created");

      if (isEdit) {
        reset();
        onOpenChange(false);
      } else {
        reset({
          name: "",
          description: "",
          icon: "",
          parentCategoryId:
            parentCategoryId === "__root__" ? "" : parentCategoryId ?? "",
        });

        setTimeout(() => {
          const nameInput = document.querySelector(
            'input[name="name"]'
          ) as HTMLInputElement | null;
          nameInput?.focus();
        }, 50);
      }
    },
    onError: (err) => toast.error(extractApiError(err)),
  });

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {isEdit ? "Edit Category" : "New Category"}
          </DialogTitle>
          <DialogDescription className="sr-only">
            {isEdit
              ? "Modify the category details"
              : "Create a new product category"}
          </DialogDescription>
        </DialogHeader>

        <form
          onSubmit={handleSubmit((v) => mutation.mutate(v))}
          className="space-y-4"
        >
          <div className="space-y-1">
            <Label htmlFor="name">Name *</Label>
            <Input id="name" {...register("name")} placeholder="Electronics" />
            {errors.name && (
              <p className="text-xs text-destructive">{errors.name.message}</p>
            )}
          </div>

          <div className="space-y-1">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              rows={2}
              {...register("description")}
              placeholder="Electronic devices and accessories"
            />
          </div>

          <div className="space-y-1">
            <Label htmlFor="icon">Icon (optional)</Label>
            <Input
              id="icon"
              {...register("icon")}
              placeholder="electronics or emoji 📱"
            />
            <p className="text-xs text-muted-foreground">
              An icon name (used by frontend icon lookup) or emoji
            </p>
          </div>

          <div className="space-y-1">
            <Label>Parent Category</Label>
            <Select
              value={parentCategoryId === "" ? "__root__" : parentCategoryId ?? "__root__"}
              onValueChange={(v) =>
                setValue("parentCategoryId", v === "__root__" ? "" : v)
              }
            >
              <SelectTrigger>
                <SelectValue placeholder="None (root category)" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="__root__">None (root category)</SelectItem>
                {parentOptions.map((c) => (
                  <SelectItem key={c.id} value={String(c.id)}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <p className="text-xs text-muted-foreground">
              Leave empty for a top-level category. Only root categories can be
              selected as a parent.
            </p>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              {isEdit ? "Cancel" : "Done"}
            </Button>
            <Button type="submit" disabled={mutation.isPending}>
              {mutation.isPending
                ? "Saving..."
                : isEdit
                ? "Save Changes"
                : "Create Category"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}