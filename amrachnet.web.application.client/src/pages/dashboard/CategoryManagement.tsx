import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "sonner";
import { categoryService } from "@/api/categoryService";
import { extractApiError } from "@/api/apiClient";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Plus, Pencil, Trash2, FolderTree, ChevronRight, ChevronDown,
} from "lucide-react";
import CategoryForm from "@/components/dashboard/CategoryForm";
import type { components } from "@/types/generated";

type CategoryDto = components["schemas"]["CategoryDto"];

export default function CategoryManagement() {
  const queryClient = useQueryClient();
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<CategoryDto | null>(null);
  const [defaultParent, setDefaultParent] = useState<number | null>(null);
  const [deleting, setDeleting] = useState<CategoryDto | null>(null);
  const [expandedIds, setExpandedIds] = useState<Record<number, boolean>>({});

  const { data, isLoading, isError, error } = useQuery<CategoryDto[]>({
    queryKey: ["categories"],
    queryFn: () => categoryService.list(),
    retry: false,
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => categoryService.remove(id),
    onSuccess: () => {
      toast.success("Category deleted");
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      setDeleting(null);
    },
    onError: (err) => {
      toast.error(extractApiError(err));
      setDeleting(null);
    },
  });

  // Build tree from flat list
  const tree = buildTree(data ?? []);

  const toggleExpand = (id: number) =>
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Categories</h1>
          <p className="text-sm text-muted-foreground">
            Manage product categories and subcategories
          </p>
        </div>
        <Button
          onClick={() => {
            setEditing(null);
            setDefaultParent(null);
            setFormOpen(true);
          }}
        >
          <Plus className="h-4 w-4 mr-1" /> New Category
        </Button>
      </div>

      {isLoading ? (
        <Skeleton className="h-64 w-full" />
      ) : isError ? (
        <div className="rounded-md border border-destructive/40 bg-destructive/5 p-4 text-sm text-destructive">
          Failed to load categories:{" "}
          {(error as Error)?.message ?? "Unknown error"}
        </div>
      ) : !data || data.length === 0 ? (
        <Card className="p-12 text-center space-y-3">
          <FolderTree className="h-12 w-12 text-muted-foreground mx-auto" />
          <p className="text-muted-foreground">No categories yet.</p>
          <Button
            onClick={() => {
              setEditing(null);
              setDefaultParent(null);
              setFormOpen(true);
            }}
          >
            <Plus className="h-4 w-4 mr-1" /> Create your first category
          </Button>
        </Card>
      ) : (
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Description</TableHead>
                <TableHead>Icon</TableHead>
                <TableHead>Parent</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {tree.map((node) => (
                <CategoryRows
                  key={node.category.id}
                  node={node}
                  depth={0}
                  expandedIds={expandedIds}
                  onToggle={toggleExpand}
                  onEdit={(c) => {
                    setEditing(c);
                    setDefaultParent(null);
                    setFormOpen(true);
                  }}
                  onDelete={(c) => setDeleting(c)}
                  onAddChild={(parentId) => {
                    setEditing(null);
                    setDefaultParent(parentId);
                    setFormOpen(true);
                  }}
                />
              ))}
            </TableBody>
          </Table>
        </Card>
      )}

      <CategoryForm
        open={formOpen}
        onOpenChange={setFormOpen}
        category={editing}
        defaultParentId={defaultParent}
      />

      <AlertDialog
        open={!!deleting}
        onOpenChange={(o) => !o && setDeleting(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete "{deleting?.name}"?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently remove the category. Products using this
              category may be affected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleting?.id && deleteMutation.mutate(deleting.id)}
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

interface TreeNode {
  category: CategoryDto;
  children: TreeNode[];
}

function buildTree(categories: CategoryDto[]): TreeNode[] {
  const byId = new Map<number, TreeNode>();
  const roots: TreeNode[] = [];

  categories.forEach((c) => {
    if (c.id != null) {
      byId.set(c.id, { category: c, children: [] });
    }
  });

  categories.forEach((c) => {
    if (c.id == null) return;
    const node = byId.get(c.id)!;
    const parentId = c.parentCategoryId;
    if (parentId != null && byId.has(parentId)) {
      byId.get(parentId)!.children.push(node);
    } else {
      roots.push(node);
    }
  });

  return roots;
}

interface CategoryRowsProps {
  node: TreeNode;
  depth: number;
  expandedIds: Record<number, boolean>;
  onToggle: (id: number) => void;
  onEdit: (c: CategoryDto) => void;
  onDelete: (c: CategoryDto) => void;
  onAddChild: (parentId: number) => void;
}

function CategoryRows({
  node,
  depth,
  expandedIds,
  onToggle,
  onEdit,
  onDelete,
  onAddChild,
}: CategoryRowsProps) {
  const c = node.category;
  const hasChildren = node.children.length > 0;
  const isExpanded = c.id != null && !!expandedIds[c.id];

  return (
    <>
      <TableRow>
        <TableCell>
          <div
            className="flex items-center gap-2"
            style={{ paddingLeft: depth * 24 }}
          >
            {hasChildren ? (
              <button
                type="button"
                aria-expanded={isExpanded}
                aria-label={isExpanded ? "Collapse" : "Expand"}
                onClick={() => c.id != null && onToggle(c.id)}
                className="p-1 -ml-1 text-muted-foreground hover:text-primary transition-colors"
              >
                {isExpanded ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </button>
            ) : depth > 0 ? (
              <ChevronRight className="h-3 w-3 text-muted-foreground" />
            ) : (
              <span className="w-5" />
            )}
            <span className="font-medium">{c.name}</span>
          </div>
        </TableCell>
        <TableCell className="text-sm text-muted-foreground max-w-xs truncate">
          {c.description || "—"}
        </TableCell>
        <TableCell className="text-sm">{c.icon || "—"}</TableCell>
        <TableCell className="text-sm text-muted-foreground">
          {c.parentCategoryId ? `#${c.parentCategoryId}` : "—"}
        </TableCell>
        <TableCell className="text-right">
          <div className="flex justify-end gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => c.id != null && onAddChild(c.id)}
              title="Add subcategory"
            >
              <Plus className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(c)}
              title="Edit"
            >
              <Pencil className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(c)}
              title="Delete"
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </TableCell>
      </TableRow>

      {/* Children rendered only when this node is expanded */}
      {hasChildren && isExpanded &&
        node.children.map((child) => (
          <CategoryRows
            key={child.category.id}
            node={child}
            depth={depth + 1}
            expandedIds={expandedIds}
            onToggle={onToggle}
            onEdit={onEdit}
            onDelete={onDelete}
            onAddChild={onAddChild}
          />
        ))}
    </>
  );
}